import { baseLeads } from "@/lib/backend/mock-data";
import { calculateFitScore, defaultNextAction, estimateConfidence } from "@/lib/backend/scoring";
import { getStore, opportunityLeadKey } from "@/lib/backend/store";
import { opportunityPatchSchema, opportunitySearchSchema } from "@/lib/backend/validation";
import type {
  Opportunity,
  OpportunityFilters,
  OpportunitySearchInput,
  OpportunitySource,
  OpportunityStage,
} from "@/types/business";

function normalize(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizeSemanticTerm(value: string): string {
  return normalize(value)
    .replace(/\bapps?\b/g, "app")
    .replace(/\bsistemas?\b/g, "sistema")
    .replace(/\bintegracoes?\b/g, "integracao");
}

function sourceQuery(source: OpportunitySource, lead: (typeof baseLeads)[number]): string {
  switch (source) {
    case "linkedin":
      return `site:linkedin.com/company ${lead.companyName} ${lead.sector}`;
    case "comunidade":
      return `${lead.companyName} comunidade tecnologia ${lead.projectType}`;
    case "indicacao":
      return `${lead.companyName} ${lead.sector} software b2b`;
    case "inbound":
      return `${lead.companyName} ${lead.projectType} software`;
    case "evento":
      return `${lead.companyName} evento tecnologia ${lead.sector}`;
    case "edital":
      return `${lead.companyName} edital tecnologia ${lead.projectType}`;
    default:
      return `${lead.companyName} ${lead.sector} tecnologia`;
  }
}

function buildSourceUrl(lead: (typeof baseLeads)[number]): string {
  if (lead.sourceUrl) {
    return lead.sourceUrl;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(sourceQuery(lead.source, lead))}`;
}

function fallbackSourceUrl(opportunity: Opportunity): string {
  const lead = baseLeads.find(
    (item) =>
      normalize(item.companyName) === normalize(opportunity.companyName) &&
      item.projectType === opportunity.projectType,
  );

  if (lead) {
    return buildSourceUrl(lead);
  }

  const query = `${opportunity.companyName} ${opportunity.sector} ${opportunity.projectType} ${opportunity.source}`;
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function textMatchesOpportunity(opportunity: Opportunity, q: string): boolean {
  const text = normalize(q);
  const haystack = normalize(
    [
      opportunity.companyName,
      opportunity.sector,
      opportunity.description,
      opportunity.projectType,
      ...opportunity.tags,
      ...opportunity.requiredCapabilities,
      ...opportunity.painPoints,
    ].join(" "),
  );

  return haystack.includes(text);
}

function shouldIncludeLead(lead: (typeof baseLeads)[number], input: OpportunitySearchInput): boolean {
  const q = input.query?.trim();

  if (q) {
    const text = normalize(q);
    const leadBlob = normalize(
      [
        lead.companyName,
        lead.sector,
        lead.description,
        lead.projectType,
        ...lead.requiredCapabilities,
        ...lead.painPoints,
        ...lead.tags,
      ].join(" "),
    );

    if (!leadBlob.includes(text)) {
      return false;
    }
  }

  if (input.minBudget !== undefined && lead.estimatedBudget < input.minBudget) {
    return false;
  }

  if (input.maxBudget !== undefined && lead.estimatedBudget > input.maxBudget) {
    return false;
  }

  if (input.regions?.length) {
    const location = normalize(lead.location);

    const normalizedRegions = input.regions.map(normalize);
    const nationalScope = normalizedRegions.some((region) =>
      ["brasil", "brazil", "nacional", "todo brasil"].includes(region),
    );

    const regionMatch = nationalScope || normalizedRegions.some((region) => {
      if (region === "remoto" || region === "remote") {
        return location.includes("remoto") || location.includes("remote");
      }

      return location.includes(region) || region.includes(location);
    });

    if (!regionMatch) {
      return false;
    }
  }

  if (input.focusServices?.length) {
    const normalizedFocusServices = input.focusServices.map(normalizeSemanticTerm);
    const normalizedCapabilities = lead.requiredCapabilities.map(normalizeSemanticTerm);

    const hasFocus = normalizedFocusServices.some((focus) =>
      normalizedCapabilities.some((capability) => capability.includes(focus) || focus.includes(capability)),
    );

    if (!hasFocus) {
      return false;
    }
  }

  return true;
}

function fromStage(stage: OpportunityStage | undefined): OpportunityStage {
  return stage ?? "nova";
}

export function listOpportunities(filters: OpportunityFilters = {}): Opportunity[] {
  const store = getStore();
  const opportunities = Object.values(store.opportunities).map((opportunity) => {
    if (opportunity.sourceUrl) {
      return opportunity;
    }

    const hydrated = {
      ...opportunity,
      sourceUrl: fallbackSourceUrl(opportunity),
    };

    store.opportunities[opportunity.id] = hydrated;
    return hydrated;
  });

  return opportunities
    .filter((opportunity) => {
      if (filters.stage && opportunity.stage !== filters.stage) {
        return false;
      }

      if (filters.source && opportunity.source !== filters.source) {
        return false;
      }

      if (filters.minFitScore !== undefined && opportunity.fitScore < filters.minFitScore) {
        return false;
      }

      if (filters.q && !textMatchesOpportunity(opportunity, filters.q)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (a.fitScore !== b.fitScore) {
        return b.fitScore - a.fitScore;
      }

      return b.updatedAt.localeCompare(a.updatedAt);
    });
}

export function searchOpportunities(input: unknown): Opportunity[] {
  const parsed = opportunitySearchSchema.parse(input ?? {});
  const store = getStore();
  const profile = store.profile;
  const now = new Date().toISOString();

  const candidates = baseLeads.filter((lead) => shouldIncludeLead(lead, parsed));
  const limit = parsed.limit ?? 15;

  const results = candidates.map((lead) => {
    const key = opportunityLeadKey(lead.companyName, lead.projectType);
    const existingId = store.leadKeyIndex[key];
    const existing = existingId ? store.opportunities[existingId] : undefined;
    const id = existing?.id ?? crypto.randomUUID();

    const next: Opportunity = {
      id,
      companyName: lead.companyName,
      sector: lead.sector,
      source: lead.source,
      sourceUrl: buildSourceUrl(lead),
      projectType: lead.projectType,
      description: lead.description,
      painPoints: lead.painPoints,
      requiredCapabilities: lead.requiredCapabilities,
      estimatedBudget: lead.estimatedBudget,
      location: lead.location,
      timeframeDays: lead.timeframeDays,
      stage: fromStage(existing?.stage),
      fitScore: 0,
      confidence: 0,
      nextAction: existing?.nextAction ?? defaultNextAction(fromStage(existing?.stage)),
      tags: lead.tags,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    next.fitScore = calculateFitScore(next, profile);
    next.confidence = estimateConfidence(next);

    store.opportunities[next.id] = next;
    store.leadKeyIndex[key] = next.id;

    return next;
  });

  return results.sort((a, b) => b.fitScore - a.fitScore).slice(0, limit);
}

export function getOpportunityById(id: string): Opportunity | undefined {
  return getStore().opportunities[id];
}

export function updateOpportunity(id: string, patch: unknown): Opportunity {
  const parsed = opportunityPatchSchema.parse(patch ?? {});
  const store = getStore();
  const current = store.opportunities[id];

  if (!current) {
    throw new Error("Opportunity not found");
  }

  const nextStage = parsed.stage ?? current.stage;
  const updated: Opportunity = {
    ...current,
    stage: nextStage,
    nextAction: parsed.nextAction ?? (parsed.stage ? defaultNextAction(parsed.stage) : current.nextAction),
    tags: parsed.tags ?? current.tags,
    updatedAt: new Date().toISOString(),
  };

  store.opportunities[id] = updated;
  return updated;
}

export function pipelineSummary() {
  const summary = {
    total: 0,
    nova: 0,
    qualificada: 0,
    proposta: 0,
    negociacao: 0,
    ganha: 0,
    perdida: 0,
  };

  for (const opportunity of Object.values(getStore().opportunities)) {
    summary.total += 1;
    summary[opportunity.stage] += 1;
  }

  return summary;
}

export function createOutreachMessage(id: string): string {
  const store = getStore();
  const profile = store.profile;
  const opportunity = store.opportunities[id];

  if (!opportunity) {
    throw new Error("Opportunity not found");
  }

  const serviceHighlights = profile.services.slice(0, 3).join(", ");

  return [
    `Assunto: ${opportunity.companyName} | proposta de aceleracao digital`,
    "",
    `Ola time da ${opportunity.companyName},`,
    "",
    `Mapeamos a oportunidade de ${opportunity.projectType} com foco em ${opportunity.painPoints.join(", ")}.`,
    `A ${profile.companyName} atua com ${serviceHighlights} e pode entregar uma proposta enxuta em ate 5 dias uteis.`,
    `Faixa sugerida para o projeto: R$ ${opportunity.estimatedBudget.toLocaleString("pt-BR")}.`,
    "",
    `Sugestao de proximo passo: ${opportunity.nextAction}`,
    "",
    `Se fizer sentido, podemos agendar uma call de discovery de 30 minutos ainda esta semana.`,
    "",
    `Abracos,`,
    `${profile.contactName}`,
    `${profile.companyName}`,
  ].join("\n");
}
