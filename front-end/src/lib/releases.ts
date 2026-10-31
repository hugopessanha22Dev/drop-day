import {
  filterGamesByPlatforms,
  getCachedMonth,
  readReleasesCache,
  writeMonthToCache,
} from "./releases-store";
import { fetchAllMonthReleases } from "./rawg";
import { getGamesFromDatabase } from "./sync-games";
import type { GameRelease, PlatformKey } from "./types";

function withMetacritic(games: GameRelease[]): GameRelease[] {
  return games.map((g) => ({
    ...g,
    slug: g.slug ?? null,
    metacritic: g.metacritic ?? null,
    metacriticUser: g.metacriticUser ?? null,
    metacriticUrl: g.metacriticUrl ?? null,
    storeLinks: g.storeLinks ?? [],
  }));
}

export async function getMonthReleases(options: {
  year: number;
  month: number;
  platforms: PlatformKey[];
  apiKey: string;
  preferCache?: boolean;
}): Promise<{
  games: GameRelease[];
  fromCache: boolean;
  fromDatabase?: boolean;
  updatedAt: string | null;
}> {
  const { year, month, platforms, apiKey, preferCache = true } = options;

  try {
    const dbGames = await getGamesFromDatabase({ year, month, platforms });
    if (dbGames.length > 0) {
      return {
        games: withMetacritic(dbGames.filter((g) => Boolean(g.released))),
        fromCache: false,
        fromDatabase: true,
        updatedAt: new Date().toISOString(),
      };
    }
  } catch {
    // DB may be unavailable during first boot — fall through
  }

  if (preferCache) {
    const cache = await readReleasesCache();
    const entry = getCachedMonth(cache, year, month);
    if (entry) {
      return {
        games: withMetacritic(filterGamesByPlatforms(entry.games, platforms)),
        fromCache: true,
        updatedAt: entry.updatedAt,
      };
    }
  }

  const games = await fetchAllMonthReleases({ year, month, apiKey });
  const cache = await writeMonthToCache(year, month, games);
  try {
    const { syncGamesToDatabase } = await import("./sync-games");
    await syncGamesToDatabase(games);
  } catch {
    // ignore sync errors on read path
  }
  return {
    games: withMetacritic(filterGamesByPlatforms(games, platforms)),
    fromCache: false,
    updatedAt: cache.years[year]?.months[String(month)]?.updatedAt ?? null,
  };
}
