import { getStore } from "@/lib/backend/store";
import { businessProfileSchema } from "@/lib/backend/validation";
import type { BusinessProfile } from "@/types/business";

function normalizeWebsite(value: string | undefined): string | undefined {
  const trimmed = value?.trim();

  if (!trimmed) {
    return undefined;
  }

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export function getProfile(): BusinessProfile {
  return getStore().profile;
}

export function updateProfile(input: unknown): BusinessProfile {
  const parsed = businessProfileSchema.parse(input);
  const store = getStore();
  const now = new Date().toISOString();

  store.profile = {
    ...store.profile,
    ...parsed,
    website: normalizeWebsite(parsed.website),
    updatedAt: now,
    createdAt: store.profile.createdAt || now,
  };

  return store.profile;
}
