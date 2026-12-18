export interface ReleasePoint {
  id: string;
  label: string;
  shortDate: string;
  fullDate: string;
  publishedAt: string;
  downloads: number;
  cumulative: number;
  sizeMb: number;
  isLatest: boolean;
}

export interface ReleaseStatsPayload {
  source: "live" | "snapshot";
  totalDownloads: number;
  releaseCount: number;
  latestDownloads: number;
  latestDate: string;
  peakDownloads: number;
  peakLabel: string;
  peakDate: string;
  nextMilestone: number;
  milestoneProgress: number;
  releases: ReleasePoint[];
}

interface RawGitHubAsset {
  name?: string;
  download_count?: number;
  size?: number;
}

interface RawGitHubRelease {
  id?: number;
  tag_name?: string;
  draft?: boolean;
  published_at?: string;
  assets?: RawGitHubAsset[];
}

const ID_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

export function formatShortDateId(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return `${date.getUTCDate()} ${ID_MONTHS[date.getUTCMonth()]}`;
}

export function formatFullDateId(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return `${date.getUTCDate()} ${ID_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function computeNextMilestone(total: number): number {
  const steps = [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000];
  for (const step of steps) {
    if (total < step) return step;
  }
  return Math.ceil((total + 1) / 50000) * 50000;
}

export function buildReleaseStats(
  items: {
    id: string;
    publishedAt: string;
    downloads: number;
    sizeMb: number;
  }[],
  source: "live" | "snapshot"
): ReleaseStatsPayload {
  // Sort chronologically (oldest -> newest) for chart & cumulative growth curve
  const sorted = [...items].sort(
    (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
  );

  let runningTotal = 0;
  const releases: ReleasePoint[] = sorted.map((item, idx) => {
    runningTotal += item.downloads;
    const isLatest = idx === sorted.length - 1;
    return {
      id: item.id,
      label: isLatest ? "Terbaru" : `Rilis #${idx + 1}`,
      shortDate: formatShortDateId(item.publishedAt),
      fullDate: formatFullDateId(item.publishedAt),
      publishedAt: item.publishedAt,
      downloads: item.downloads,
      cumulative: runningTotal,
      sizeMb: item.sizeMb,
      isLatest,
    };
  });

  const totalDownloads = runningTotal;
  const latest = releases[releases.length - 1];
  const peak = releases.reduce<ReleasePoint | undefined>(
    (best, curr) => (!best || curr.downloads > best.downloads ? curr : best),
    undefined
  );

  const nextMilestone = computeNextMilestone(totalDownloads);
  const milestoneProgress = Math.min(
    100,
    Math.round((totalDownloads / Math.max(nextMilestone, 1)) * 100)
  );

  return {
    source,
    totalDownloads,
    releaseCount: releases.length,
    latestDownloads: latest?.downloads ?? 0,
    latestDate: latest?.fullDate ?? "—",
    peakDownloads: peak?.downloads ?? 0,
    peakLabel: peak?.label ?? "—",
    peakDate: peak?.fullDate ?? "—",
    nextMilestone,
    milestoneProgress,
    releases,
  };
}

export function normalizeGitHubReleases(
  raw: unknown
): ReleaseStatsPayload | null {
  if (!Array.isArray(raw)) return null;

  const parsed = (raw as RawGitHubRelease[])
    .filter((rel) => !rel.draft && Boolean(rel.published_at))
    .map((rel, idx) => {
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const apkAssets = assets.filter((a) =>
        (a.name ?? "").toLowerCase().endsWith(".apk")
      );
      const targetAssets = apkAssets.length > 0 ? apkAssets : assets;

      const downloads = targetAssets.reduce(
        (sum, asset) => sum + (typeof asset.download_count === "number" ? asset.download_count : 0),
        0
      );
      const totalBytes = targetAssets.reduce(
        (sum, asset) => sum + (typeof asset.size === "number" ? asset.size : 0),
        0
      );

      return {
        id: String(rel.id ?? rel.tag_name ?? idx),
        publishedAt: rel.published_at as string,
        downloads,
        sizeMb: Number((totalBytes / 1048576).toFixed(1)),
      };
    });

  if (parsed.length === 0) return null;
  return buildReleaseStats(parsed, "live");
}

// Exact verified snapshot fetched from https://api.github.com/repos/vikri546/sticko/releases
export const VERIFIED_RELEASES_SNAPSHOT: ReleaseStatsPayload = buildReleaseStats(
  [
    { id: "flutter", publishedAt: "2026-11-05T04:42:59Z", downloads: 3, sizeMb: 61.5 },
    { id: "sticko-2", publishedAt: "2026-11-10T13:34:56Z", downloads: 0, sizeMb: 61.5 },
    { id: "sticko-3", publishedAt: "2026-11-11T06:25:09Z", downloads: 2, sizeMb: 61.7 },
    { id: "sticko-4", publishedAt: "2026-11-13T03:49:09Z", downloads: 3, sizeMb: 61.9 },
    { id: "sticko-5", publishedAt: "2026-11-19T14:03:51Z", downloads: 4, sizeMb: 63.1 },
    { id: "sticko-6", publishedAt: "2026-11-27T01:33:47Z", downloads: 1, sizeMb: 63.5 },
    { id: "sticko-7", publishedAt: "2026-11-29T04:06:46Z", downloads: 43, sizeMb: 64.7 },
    { id: "sticko-8", publishedAt: "2026-12-11T13:50:47Z", downloads: 6, sizeMb: 237.2 },
    { id: "sticko-9", publishedAt: "2026-12-16T07:11:05Z", downloads: 6, sizeMb: 237.3 },
  ],
  "snapshot"
);
