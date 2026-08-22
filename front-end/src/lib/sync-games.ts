import type { GameRelease, PlatformKey, StoreLink } from "@/lib/types";
import { ALL_PLATFORMS } from "@/lib/types";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { fetchMetacriticScores, metacriticGameUrl } from "@/lib/metacritic";
import {
  fetchRawgStoreLinks,
  parseStoreLinks,
} from "@/lib/stores";

export async function syncGamesToDatabase(games: GameRelease[]): Promise<number> {
  if (games.length === 0) return 0;

  let upserted = 0;
  for (const game of games) {
    const released = game.released
      ? new Date(`${game.released.slice(0, 10)}T00:00:00.000Z`)
      : null;
    const metacriticUrl = game.slug ? metacriticGameUrl(game.slug) : null;

    await prisma.game.upsert({
      where: { id: game.id },
      create: {
        id: game.id,
        slug: game.slug,
        name: game.name,
        released,
        backgroundImage: game.backgroundImage,
        platforms: game.platforms,
        metacritic: game.metacritic,
        metacriticUser: game.metacriticUser,
        metacriticUrl,
        rawgUpdatedAt: new Date(),
      },
      update: {
        slug: game.slug ?? undefined,
        name: game.name,
        released,
        backgroundImage: game.backgroundImage,
        platforms: game.platforms,
        // Never wipe enriched scores with RAWG nulls
        ...(game.metacritic != null ? { metacritic: game.metacritic } : {}),
        ...(game.metacriticUser != null
          ? { metacriticUser: game.metacriticUser }
          : {}),
        ...(metacriticUrl ? { metacriticUrl } : {}),
        rawgUpdatedAt: new Date(),
      },
    });
    upserted += 1;
  }

  return upserted;
}

/** Pull critic + user scores from Metacritic pages for a batch of games. */
export async function enrichMetacriticScores(options?: {
  limit?: number;
}): Promise<number> {
  const limit = options?.limit ?? 25;
  const candidates = await prisma.game.findMany({
    where: {
      slug: { not: null },
      OR: [{ metacritic: null }, { metacriticUser: null }],
    },
    orderBy: [{ released: "desc" }],
    take: limit,
  });

  let updated = 0;
  for (const game of candidates) {
    if (!game.slug) continue;
    const scores = await fetchMetacriticScores(game.slug, game.metacritic);
    if (!scores) continue;

    const nextCritic = scores.critic ?? game.metacritic;
    const nextUser = scores.user ?? game.metacriticUser;
    if (
      nextCritic === game.metacritic &&
      nextUser === game.metacriticUser &&
      scores.url === game.metacriticUrl
    ) {
      continue;
    }

    await prisma.game.update({
      where: { id: game.id },
      data: {
        ...(scores.critic != null ? { metacritic: scores.critic } : {}),
        ...(scores.user != null ? { metacriticUser: scores.user } : {}),
        metacriticUrl: scores.url,
      },
    });
    updated += 1;
    await new Promise((r) => setTimeout(r, 400));
  }
  return updated;
}

/**
 * On-demand enrich for a single game page view when scores are still missing.
 * Pass `force: true` to refresh even when both scores already exist.
 */
export async function ensureGameMetacriticScores(
  gameId: number,
  options?: { force?: boolean },
): Promise<{
  metacritic: number | null;
  metacriticUser: number | null;
  metacriticUrl: string | null;
} | null> {
  const game = await prisma.game.findUnique({ where: { id: gameId } });
  if (!game?.slug) return null;

  const url = game.metacriticUrl ?? metacriticGameUrl(game.slug);
  const hasBoth = game.metacritic != null && game.metacriticUser != null;
  if (hasBoth && !options?.force) {
    return {
      metacritic: game.metacritic,
      metacriticUser: game.metacriticUser,
      metacriticUrl: url,
    };
  }

  // Skip live scrape for far-future titles with no scores yet (job handles later)
  const now = Date.now();
  const releaseMs = game.released?.getTime() ?? now;
  const farFuture = releaseMs > now + 7 * 24 * 60 * 60 * 1000;
  const completelyEmpty = game.metacritic == null && game.metacriticUser == null;
  if (!options?.force && completelyEmpty && farFuture) {
    if (!game.metacriticUrl) {
      await prisma.game.update({
        where: { id: game.id },
        data: { metacriticUrl: url },
      });
    }
    return {
      metacritic: null,
      metacriticUser: null,
      metacriticUrl: url,
    };
  }

  const scores = await fetchMetacriticScores(game.slug, game.metacritic);
  if (!scores) {
    return {
      metacritic: game.metacritic,
      metacriticUser: game.metacriticUser,
      metacriticUrl: url,
    };
  }

  const nextCritic = scores.critic ?? game.metacritic;
  const nextUser = scores.user ?? game.metacriticUser;

  await prisma.game.update({
    where: { id: game.id },
    data: {
      ...(scores.critic != null ? { metacritic: scores.critic } : {}),
      ...(scores.user != null ? { metacriticUser: scores.user } : {}),
      metacriticUrl: scores.url,
    },
  });

  return {
    metacritic: nextCritic,
    metacriticUser: nextUser,
    metacriticUrl: scores.url,
  };
}

/** On-demand RAWG store links for a game page. */
export async function ensureGameStoreLinks(
  gameId: number,
  options?: { force?: boolean },
): Promise<StoreLink[]> {
  const game = await prisma.game.findUnique({ where: { id: gameId } });
  if (!game) return [];

  const existing = parseStoreLinks(game.storeLinks);
  // null = never checked; [] = checked, none found
  if (game.storeLinks != null && !options?.force) {
    return existing;
  }

  const apiKey = process.env.RAWG_API_KEY;
  if (!apiKey) return existing;

  const links = await fetchRawgStoreLinks(gameId, apiKey);
  await prisma.game.update({
    where: { id: gameId },
    data: { storeLinks: links },
  });
  return links;
}

/** Background fill for games without storeLinks yet. */
export async function enrichStoreLinks(options?: {
  limit?: number;
}): Promise<number> {
  const limit = options?.limit ?? 20;
  const apiKey = process.env.RAWG_API_KEY;
  if (!apiKey) return 0;

  const candidates = await prisma.game.findMany({
    where: { storeLinks: { equals: Prisma.DbNull } },
    orderBy: [{ released: "desc" }],
    take: limit,
  });

  let updated = 0;
  for (const game of candidates) {
    const links = await fetchRawgStoreLinks(game.id, apiKey);
    await prisma.game.update({
      where: { id: game.id },
      data: { storeLinks: links },
    });
    updated += 1;
    await new Promise((r) => setTimeout(r, 250));
  }
  return updated;
}

export async function getGamesFromDatabase(options: {
  year: number;
  month: number;
  platforms: string[];
}): Promise<GameRelease[]> {
  const { year, month, platforms } = options;
  if (platforms.length === 0) return [];

  const start = new Date(Date.UTC(year, month - 1, 1));
  const end = new Date(Date.UTC(year, month, 0));

  const rows = await prisma.game.findMany({
    where: {
      released: {
        gte: start,
        lte: end,
      },
      platforms: {
        hasSome: platforms,
      },
    },
    orderBy: { released: "asc" },
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    released: row.released
      ? row.released.toISOString().slice(0, 10)
      : "",
    backgroundImage: row.backgroundImage,
    platforms: row.platforms.filter((p): p is PlatformKey =>
      ALL_PLATFORMS.includes(p as PlatformKey),
    ),
    metacritic: row.metacritic,
    metacriticUser: row.metacriticUser,
    metacriticUrl: row.metacriticUrl,
    storeLinks: parseStoreLinks(row.storeLinks),
  }));
}
