import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { GameRelease, PlatformKey } from "./types";
import { isSupportedYear } from "./types";

export type MonthCacheEntry = {
  updatedAt: string;
  games: GameRelease[];
};

export type YearCacheEntry = {
  updatedAt: string | null;
  months: Record<string, MonthCacheEntry>;
};

export type ReleasesCache = {
  years: Partial<Record<number, YearCacheEntry>>;
};

const DATA_DIR = path.join(process.cwd(), ".data");
const CACHE_FILE = path.join(DATA_DIR, "releases-cache.json");

function emptyCache(): ReleasesCache {
  return { years: {} };
}

function normalizeYearCache(value: unknown): YearCacheEntry | null {
  if (typeof value !== "object" || value === null) return null;
  const entry = value as Partial<YearCacheEntry>;
  if (typeof entry.months !== "object" || entry.months === null) return null;
  return {
    updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : null,
    months: entry.months,
  };
}

function parseReleasesCache(value: unknown): ReleasesCache {
  if (typeof value !== "object" || value === null) return emptyCache();
  const parsed = value as {
    years?: unknown;
    year?: unknown;
    updatedAt?: unknown;
    months?: unknown;
  };

  if (typeof parsed.years === "object" && parsed.years !== null) {
    const years: ReleasesCache["years"] = {};
    for (const year of [2026, 2027]) {
      const entry = normalizeYearCache(
        (parsed.years as Record<string, unknown>)[String(year)],
      );
      if (entry) years[year] = entry;
    }
    return { years };
  }

  if (typeof parsed.year === "number" && isSupportedYear(parsed.year)) {
    const entry = normalizeYearCache({
      updatedAt: parsed.updatedAt,
      months: parsed.months,
    });
    if (entry) return { years: { [parsed.year]: entry } };
  }

  return emptyCache();
}

export async function readReleasesCache(): Promise<ReleasesCache> {
  try {
    const raw = await readFile(CACHE_FILE, "utf8");
    return parseReleasesCache(JSON.parse(raw) as unknown);
  } catch {
    return emptyCache();
  }
}

export async function writeMonthToCache(
  year: number,
  month: number,
  games: GameRelease[],
): Promise<ReleasesCache> {
  if (!isSupportedYear(year)) {
    throw new RangeError(`Unsupported calendar year: ${year}`);
  }

  const cache = await readReleasesCache();
  const now = new Date().toISOString();
  const yearCache = cache.years[year] ?? { updatedAt: null, months: {} };
  yearCache.months[String(month)] = { updatedAt: now, games };
  yearCache.updatedAt = now;
  cache.years[year] = yearCache;
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), "utf8");
  return cache;
}

export function getCachedMonth(
  cache: ReleasesCache,
  year: number,
  month: number,
): MonthCacheEntry | null {
  return cache.years[year]?.months[String(month)] ?? null;
}

export function filterGamesByPlatforms(
  games: GameRelease[],
  platforms: PlatformKey[],
): GameRelease[] {
  if (platforms.length === 0) return [];
  return games
    .map((game) => {
      const overlap = game.platforms.filter((p) => platforms.includes(p));
      if (overlap.length === 0) return null;
      return { ...game, platforms: overlap };
    })
    .filter((g): g is GameRelease => g != null);
}
