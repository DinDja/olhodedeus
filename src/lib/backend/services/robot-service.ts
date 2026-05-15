import { getStore } from "@/lib/backend/store";
import {
  pipelineSummary,
  searchOpportunities,
} from "@/lib/backend/services/opportunity-service";
import {
  automationConfigSchema,
  robotRunSchema,
} from "@/lib/backend/validation";
import type {
  AutomationConfig,
  Opportunity,
  RobotAction,
  RobotRunInput,
  RobotRunReport,
  RobotStatus,
} from "@/types/business";

function resetDailyWindowIfNeeded(): void {
  const store = getStore();
  const today = new Date().toISOString().slice(0, 10);

  if (store.runWindowDate !== today) {
    store.runWindowDate = today;
    store.runsToday = 0;
  }
}

function classifyPotential(
  opportunity: Opportunity,
  config: AutomationConfig,
): {
  priority: RobotAction["priority"];
  reason: string;
} {
  if (opportunity.fitScore >= config.highPriorityThreshold) {
    return {
      priority: "alta",
      reason: `fitScore ${opportunity.fitScore}% >= limiar de alta prioridade ${config.highPriorityThreshold}%`,
    };
  }

  if (opportunity.fitScore >= config.mediumPriorityThreshold) {
    return {
      priority: "media",
      reason: `fitScore ${opportunity.fitScore}% >= limiar de media prioridade ${config.mediumPriorityThreshold}%`,
    };
  }

  return {
    priority: "baixa",
    reason: `fitScore ${opportunity.fitScore}% abaixo do limiar de media prioridade`,
  };
}

export function getRobotConfig(): AutomationConfig {
  return getStore().config;
}

export function updateRobotConfig(input: unknown): AutomationConfig {
  const parsed = automationConfigSchema.parse(input);
  const store = getStore();

  store.config = parsed;
  return store.config;
}

export function listRobotRuns(limit = 20): RobotRunReport[] {
  return getStore().runs.slice(0, Math.max(1, Math.min(100, limit)));
}

export function getRobotStatus(): RobotStatus {
  const store = getStore();
  const totalOpportunities = Object.keys(store.opportunities).length;

  return {
    isRunning: store.isRunning,
    automationEnabled: store.config.automationEnabled,
    totalOpportunities,
    pipeline: pipelineSummary(),
    lastRun: store.runs[0],
  };
}

export function runRobotCycle(input: unknown): RobotRunReport {
  const parsed = robotRunSchema.parse((input ?? {}) as RobotRunInput);
  const store = getStore();
  const startedAt = new Date().toISOString();

  resetDailyWindowIfNeeded();

  if (!store.config.automationEnabled) {
    throw new Error("Prospeccao automatica desativada no momento");
  }

  if (store.runsToday >= store.config.dailyRunLimit) {
    throw new Error("Limite diario de execucoes do robo atingido");
  }

  if (store.isRunning) {
    throw new Error("Ja existe uma execucao do robo em andamento");
  }

  store.isRunning = true;

  const actions: RobotAction[] = [];
  const errors: string[] = [];
  let highPriority = 0;
  let mediumPriority = 0;
  let lowPriority = 0;

  try {
    const opportunities = searchOpportunities({
      query: parsed.query,
      limit: parsed.limit ?? 15,
      minBudget: parsed.minBudget,
      maxBudget: parsed.maxBudget,
      focusServices: store.config.focusServices,
      regions: parsed.regions?.length ? parsed.regions : store.config.defaultRegions,
    });

    for (const opportunity of opportunities) {
      const classification = classifyPotential(opportunity, store.config);

      try {
        if (classification.priority === "alta") {
          highPriority += 1;
        } else if (classification.priority === "media") {
          mediumPriority += 1;
        } else {
          lowPriority += 1;
        }

        actions.push({
          opportunityId: opportunity.id,
          companyName: opportunity.companyName,
          stage: opportunity.stage,
          fitScore: opportunity.fitScore,
          priority: classification.priority,
          reason: classification.reason,
        });
      } catch (error) {
        const reason = error instanceof Error ? error.message : "falha desconhecida";
        errors.push(`${opportunity.companyName}: ${reason}`);
      }
    }

    const report: RobotRunReport = {
      id: crypto.randomUUID(),
      status: errors.length ? "failed" : "completed",
      startedAt,
      finishedAt: new Date().toISOString(),
      dryRun: Boolean(parsed.dryRun),
      query: parsed.query,
      scanned: opportunities.length,
      createdOrUpdated: opportunities.length,
      leadsFound: opportunities.length,
      highPriority,
      mediumPriority,
      lowPriority,
      errors,
      actions,
    };

    store.runs.unshift(report);
    store.runs = store.runs.slice(0, 100);
    store.runsToday += 1;

    return report;
  } finally {
    store.isRunning = false;
  }
}
