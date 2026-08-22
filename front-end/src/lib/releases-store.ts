import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { GameRelease, PlatformKey } from "./types";
import { CALENDAR_YEAR } from "./types";

export type MonthCacheEntry = {
  updatedAt: string;
  games: GameRelease[];
};

export type ReleasesCache = {
  year: number;
  updatedAt: string | null;
  months: Record<string, MonthCacheEntry>;
};

const DATA_DIR = path.join(process.cwd(), ".data");
const CACHE_FILE = path.join(DATA_DIR, "releases-cache.json");

function emptyCache(year = CALENDAR_YEAR): ReleasesCache {
  return { year, updatedAt: null, months: {} };
}

export async function readReleasesCache(): Promise<ReleasesCache> {
  try {
    const raw = await readFile(CACHE_FILE, "utf8");
    const parsed = JSON.parse(raw) as ReleasesCache;
    if (parsed.year !== CALENDAR_YEAR) return emptyCache();
    return {
      year: parsed.year,
      updatedAt: parsed.updatedAt ?? null,
      months: parsed.months ?? {},
    };
  } catch {
    return emptyCache();
  }
}

export async function writeMonthToCache(
  month: number,
  games: GameRelease[],
): Promise<ReleasesCache> {
  const cache = await readReleasesCache();
  const now = new Date().toISOString();
  cache.months[String(month)] = { updatedAt: now, games };
  cache.updatedAt = now;
  cache.year = CALENDAR_YEAR;
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(CACHE_FILE, JSON.stringify(cache, null, 2), "utf8");
  return cache;
}

export function getCachedMonth(
  cache: ReleasesCache,
  month: number,
): MonthCacheEntry | null {
  return cache.months[String(month)] ?? null;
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
