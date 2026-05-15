import { z } from "zod";
import { opportunitySources, opportunityStages, projectTypes } from "@/types/business";

const nonEmptyString = z.string().trim().min(1);

function isWebsiteLike(value: string): boolean {
  if (!value.trim()) {
    return true;
  }

  const candidate = value.startsWith("http://") || value.startsWith("https://")
    ? value
    : `https://${value}`;

  try {
    const parsed = new URL(candidate);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export const businessProfileSchema = z
  .object({
    companyName: nonEmptyString,
    contactName: nonEmptyString,
    email: z.string().email(),
    website: z.string().trim().optional().default("").refine(isWebsiteLike, {
      message: "website invalido",
    }),
    services: z.array(nonEmptyString).min(1),
    products: z.array(nonEmptyString),
    idealClientProfiles: z.array(nonEmptyString).min(1),
    regions: z.array(nonEmptyString).min(1),
    minBudget: z.number().int().nonnegative(),
    maxBudget: z.number().int().positive(),
    differentiators: nonEmptyString,
  })
  .superRefine((data, ctx) => {
    if (data.maxBudget < data.minBudget) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "maxBudget precisa ser maior ou igual ao minBudget",
        path: ["maxBudget"],
      });
    }
  });

export const opportunitySearchSchema = z.object({
  query: z.string().trim().optional(),
  focusServices: z.array(nonEmptyString).optional(),
  minBudget: z.number().int().nonnegative().optional(),
  maxBudget: z.number().int().positive().optional(),
  regions: z.array(nonEmptyString).optional(),
  limit: z.number().int().min(1).max(50).optional(),
});

export const opportunityPatchSchema = z.object({
  stage: z.enum(opportunityStages).optional(),
  nextAction: z.string().trim().min(1).optional(),
  tags: z.array(nonEmptyString).optional(),
});

export const automationConfigSchema = z
  .object({
    automationEnabled: z.boolean(),
    mediumPriorityThreshold: z.number().int().min(0).max(100),
    highPriorityThreshold: z.number().int().min(0).max(100),
    dailyRunLimit: z.number().int().min(1).max(200),
    focusServices: z.array(nonEmptyString).max(20),
    defaultRegions: z.array(nonEmptyString).max(20),
  })
  .superRefine((data, ctx) => {
    if (data.highPriorityThreshold < data.mediumPriorityThreshold) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "highPriorityThreshold precisa ser maior ou igual ao mediumPriorityThreshold",
        path: ["highPriorityThreshold"],
      });
    }
  });

export const robotRunSchema = z
  .object({
    query: z.string().trim().optional(),
    limit: z.number().int().min(1).max(50).optional(),
    minBudget: z.number().int().nonnegative().optional(),
    maxBudget: z.number().int().positive().optional(),
    regions: z.array(nonEmptyString).optional(),
    dryRun: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.minBudget !== undefined && data.maxBudget !== undefined && data.maxBudget < data.minBudget) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "maxBudget precisa ser maior ou igual ao minBudget",
        path: ["maxBudget"],
      });
    }
  });

export const sourceSchema = z.enum(opportunitySources);
export const stageSchema = z.enum(opportunityStages);
export const projectTypeSchema = z.enum(projectTypes);
