import type { BusinessProfile, Opportunity } from "@/types/business";

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function overlapScore(a: string[], b: string[]): number {
  if (!a.length || !b.length) return 0;

  const normalizedA = a.map((item) => normalize(item));
  const normalizedB = b.map((item) => normalize(item));

  const overlap = normalizedA.filter((item) =>
    normalizedB.some((target) => target.includes(item) || item.includes(target)),
  ).length;

  return Math.min(1, overlap / Math.max(1, normalizedA.length));
}

function budgetScore(opportunityBudget: number, minBudget: number, maxBudget: number): number {
  if (opportunityBudget >= minBudget && opportunityBudget <= maxBudget) {
    return 1;
  }

  const idealCenter = (minBudget + maxBudget) / 2;
  const distance = Math.abs(opportunityBudget - idealCenter);
  const spread = Math.max(idealCenter, 1);

  return Math.max(0, 1 - distance / spread);
}

function regionScore(opportunityLocation: string, profileRegions: string[]): number {
  if (!profileRegions.length) return 0.6;

  const location = normalize(opportunityLocation);
  const hasMatch = profileRegions.map(normalize).some((region) => location.includes(region));

  if (hasMatch) return 1;
  if (location.includes("remoto") || location.includes("remote")) return 0.85;

  return 0.4;
}

function speedScore(timeframeDays: number): number {
  if (timeframeDays <= 45) return 1;
  if (timeframeDays <= 90) return 0.85;
  if (timeframeDays <= 140) return 0.7;
  return 0.55;
}

export function calculateFitScore(opportunity: Opportunity, profile: BusinessProfile): number {
  const serviceMatch = overlapScore(profile.services, opportunity.requiredCapabilities);
  const icpMatch = overlapScore(profile.idealClientProfiles, [
    opportunity.sector,
    ...opportunity.painPoints,
    ...opportunity.tags,
  ]);
  const budgetMatch = budgetScore(opportunity.estimatedBudget, profile.minBudget, profile.maxBudget);
  const geoMatch = regionScore(opportunity.location, profile.regions);
  const urgencyMatch = speedScore(opportunity.timeframeDays);

  const weighted =
    serviceMatch * 0.36 +
    icpMatch * 0.18 +
    budgetMatch * 0.22 +
    geoMatch * 0.14 +
    urgencyMatch * 0.1;

  return Math.round(Math.max(0, Math.min(1, weighted)) * 100);
}

export function estimateConfidence(opportunity: Opportunity): number {
  const sourceWeight: Record<Opportunity["source"], number> = {
    linkedin: 0.78,
    inbound: 0.9,
    indicacao: 0.94,
    comunidade: 0.74,
    evento: 0.7,
    edital: 0.82,
  };

  const speed = opportunity.timeframeDays <= 90 ? 0.08 : 0;
  const confidence = sourceWeight[opportunity.source] + speed;

  return Math.round(Math.min(0.99, confidence) * 100);
}

export function defaultNextAction(stage: Opportunity["stage"]): string {
  const map: Record<Opportunity["stage"], string> = {
    nova: "Validar decisor e agendar call de discovery.",
    qualificada: "Enviar proposta de valor e cronograma inicial.",
    proposta: "Apresentar proposta comercial com opcao de fases.",
    negociacao: "Negociar escopo final e condicoes de fechamento.",
    ganha: "Iniciar onboarding, kick-off e plano de entregas.",
    perdida: "Registrar motivo da perda e follow-up em 60 dias.",
  };

  return map[stage];
}
