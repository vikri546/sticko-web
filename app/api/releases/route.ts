import { connection } from "next/server";
import {
  normalizeGitHubReleases,
  VERIFIED_RELEASES_SNAPSHOT,
  type ReleaseStatsPayload,
} from "@/src/lib/releases";

const GITHUB_RELEASES_API =
  "https://api.github.com/repos/vikri546/sticko/releases?per_page=20";
const CACHE_TTL_MS = 60 * 1000;

let cachedPayload: { data: ReleaseStatsPayload; expiresAt: number } | null = null;

export async function GET() {
  await connection();

  const now = Date.now();
  if (cachedPayload && cachedPayload.expiresAt > now) {
    return Response.json(cachedPayload.data, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    });
  }

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "sticko-web",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(GITHUB_RELEASES_API, {
      headers,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });

    if (res.ok) {
      const json: unknown = await res.json();
      const normalized = normalizeGitHubReleases(json);
      if (normalized) {
        cachedPayload = { data: normalized, expiresAt: now + CACHE_TTL_MS };
        return Response.json(normalized, {
          headers: {
            "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
          },
        });
      }
    }
  } catch {
    // Gracefully fall through to verified snapshot when offline or rate-limited
  }

  return Response.json(VERIFIED_RELEASES_SNAPSHOT, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
