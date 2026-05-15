export const opportunityStages = [
  "nova",
  "qualificada",
  "proposta",
  "negociacao",
  "ganha",
  "perdida",
] as const;

export type OpportunityStage = (typeof opportunityStages)[number];

export const opportunitySources = [
  "linkedin",
  "comunidade",
  "indicacao",
  "inbound",
  "evento",
  "edital",
] as const;

export type OpportunitySource = (typeof opportunitySources)[number];

export const projectTypes = [
  "saas",
  "sistema",
  "aplicativo",
  "automacao",
  "integracao",
  "consultoria",
] as const;

export type ProjectType = (typeof projectTypes)[number];

export interface BusinessProfile {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  website?: string;
  services: string[];
  products: string[];
  idealClientProfiles: string[];
  regions: string[];
  minBudget: number;
  maxBudget: number;
  differentiators: string;
  createdAt: string;
  updatedAt: string;
}

export interface Opportunity {
  id: string;
  companyName: string;
  sector: string;
  source: OpportunitySource;
  sourceUrl: string;
  projectType: ProjectType;
  description: string;
  painPoints: string[];
  requiredCapabilities: string[];
  estimatedBudget: number;
  location: string;
  timeframeDays: number;
  stage: OpportunityStage;
  fitScore: number;
  confidence: number;
  nextAction: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface OpportunitySearchInput {
  query?: string;
  focusServices?: string[];
  minBudget?: number;
  maxBudget?: number;
  regions?: string[];
  limit?: number;
}

export interface OpportunityFilters {
  stage?: OpportunityStage;
  source?: OpportunitySource;
  minFitScore?: number;
  q?: string;
}

export interface PipelineSummary {
  total: number;
  nova: number;
  qualificada: number;
  proposta: number;
  negociacao: number;
  ganha: number;
  perdida: number;
}

export interface AutomationConfig {
  automationEnabled: boolean;
  mediumPriorityThreshold: number;
  highPriorityThreshold: number;
  dailyRunLimit: number;
  focusServices: string[];
  defaultRegions: string[];
}

export interface RobotRunInput {
  query?: string;
  limit?: number;
  minBudget?: number;
  maxBudget?: number;
  regions?: string[];
  dryRun?: boolean;
}

export interface RobotAction {
  opportunityId: string;
  companyName: string;
  stage: OpportunityStage;
  fitScore: number;
  priority: "alta" | "media" | "baixa";
  reason: string;
}

export interface RobotRunReport {
  id: string;
  status: "completed" | "failed";
  startedAt: string;
  finishedAt: string;
  dryRun: boolean;
  query?: string;
  scanned: number;
  createdOrUpdated: number;
  leadsFound: number;
  highPriority: number;
  mediumPriority: number;
  lowPriority: number;
  errors: string[];
  actions: RobotAction[];
}

export interface RobotStatus {
  isRunning: boolean;
  automationEnabled: boolean;
  totalOpportunities: number;
  pipeline: PipelineSummary;
  lastRun?: RobotRunReport;
}
