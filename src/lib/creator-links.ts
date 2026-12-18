export interface CreatorLinks {
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  twitterUrl: string | null;
  linkedinUrl: string | null;
  supportMeUrl: string | null;
  supportEmail: string | null;
}

interface RawCreatorJson {
  instagramUrl?: unknown;
  facebookUrl?: unknown;
  tiktokUrl?: unknown;
  twitterUrl?: unknown;
  linkedinUrl?: unknown;
  supportMeUrl?: unknown;
  supportEmail?: unknown;
}

function sanitizeHttpUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function sanitizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return trimmed;
}

function parseJsonFallback(): RawCreatorJson {
  const raw = process.env.CREATOR_LINKS_JSON;
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as RawCreatorJson;
    }
    return {};
  } catch {
    return {};
  }
}

export function getCreatorLinks(): CreatorLinks {
  const fallback = parseJsonFallback();

  return {
    instagramUrl: sanitizeHttpUrl(
      process.env.CREATOR_INSTAGRAM_URL ?? fallback.instagramUrl
    ),
    facebookUrl: sanitizeHttpUrl(
      process.env.CREATOR_FACEBOOK_URL ?? fallback.facebookUrl
    ),
    tiktokUrl: sanitizeHttpUrl(
      process.env.CREATOR_TIKTOK_URL ?? fallback.tiktokUrl
    ),
    twitterUrl: sanitizeHttpUrl(
      process.env.CREATOR_TWITTER_URL ?? fallback.twitterUrl
    ),
    linkedinUrl: sanitizeHttpUrl(
      process.env.CREATOR_LINKEDIN_URL ?? fallback.linkedinUrl
    ),
    supportMeUrl: sanitizeHttpUrl(
      process.env.CREATOR_SUPPORT_ME_URL ?? fallback.supportMeUrl
    ),
    supportEmail: sanitizeEmail(
      process.env.CREATOR_SUPPORT_EMAIL ?? fallback.supportEmail
    ),
  };
}
