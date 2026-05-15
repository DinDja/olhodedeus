import type {
  AutomationConfig,
  BusinessProfile,
  Opportunity,
  RobotRunReport,
} from "@/types/business";

interface AutomationStore {
  profile: BusinessProfile;
  opportunities: Record<string, Opportunity>;
  leadKeyIndex: Record<string, string>;
  config: AutomationConfig;
  runs: RobotRunReport[];
  isRunning: boolean;
  runWindowDate: string;
  runsToday: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __olhoDeusAutomationStore: AutomationStore | undefined;
}

function createDefaultProfile(): BusinessProfile {
  const now = new Date().toISOString();

  return {
    id: "default-profile",
    companyName: "Minha Empresa TI",
    contactName: "Time Comercial",
    email: "comercial@minhaempresa.com",
    website: "",
    services: ["desenvolvimento de saas", "sistemas web", "apps mobile", "integracoes"],
    products: ["plataforma saas white-label"],
    idealClientProfiles: ["startups", "pmes", "operacoes com processos manuais"],
    regions: ["brasil"],
    minBudget: 15000,
    maxBudget: 250000,
    differentiators: "entrega rapida com squad senior e foco em resultado de negocio",
    createdAt: now,
    updatedAt: now,
  };
}

function createDefaultConfig(): AutomationConfig {
  return {
    automationEnabled: true,
    mediumPriorityThreshold: 72,
    highPriorityThreshold: 86,
    dailyRunLimit: 20,
    focusServices: ["saas", "sistemas web", "apps mobile", "automacao", "integracao"],
    defaultRegions: ["brasil", "remoto"],
  };
}

function createStore(): AutomationStore {
  const today = new Date().toISOString().slice(0, 10);

  return {
    profile: createDefaultProfile(),
    opportunities: {},
    leadKeyIndex: {},
    config: createDefaultConfig(),
    runs: [],
    isRunning: false,
    runWindowDate: today,
    runsToday: 0,
  };
}

export function getStore(): AutomationStore {
  if (!globalThis.__olhoDeusAutomationStore) {
    globalThis.__olhoDeusAutomationStore = createStore();
  }

  return globalThis.__olhoDeusAutomationStore;
}

export function opportunityLeadKey(companyName: string, projectType: string): string {
  return `${companyName.toLowerCase().trim()}::${projectType.toLowerCase().trim()}`;
}
