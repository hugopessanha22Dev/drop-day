import { PLATFORM_OVERRIDES } from "./platform-overrides";
import {
  ALL_PLATFORMS,
  PLATFORM_META,
  type GameRelease,
  type PlatformKey,
} from "./types";

type RawgNamedPlatform = {
  platform: { id: number; name: string; slug?: string };
};

type RawgGame = {
  id: number;
  slug?: string;
  name: string;
  released: string | null;
  background_image: string | null;
  metacritic: number | null;
  parent_platforms?: RawgNamedPlatform[];
  platforms?: RawgNamedPlatform[];
};

type RawgGamesResponse = {
  count: number;
  next: string | null;
  results: RawgGame[];
};

const PARENT_ID_TO_KEY = Object.fromEntries(
  ALL_PLATFORMS.filter((key) => PLATFORM_META[key].parentId != null).map(
    (key) => [PLATFORM_META[key].parentId as number, key],
  ),
) as Record<number, PlatformKey>;

const CHILD_ID_TO_KEY: Record<number, PlatformKey> = {};
for (const key of ALL_PLATFORMS) {
  for (const childId of PLATFORM_META[key].childIds) {
    CHILD_ID_TO_KEY[childId] = key;
  }
}

const CHILD_SLUG_TO_KEY: Record<string, PlatformKey> = {
  pc: "pc",
  playstation5: "playstation",
  playstation4: "playstation",
  playstation3: "playstation",
  playstation2: "playstation",
  playstation1: "playstation",
  "ps-vita": "playstation",
  psp: "playstation",
  "xbox-one": "xbox",
  "xbox-series-x": "xbox",
  xbox360: "xbox",
  "xbox-old": "xbox",
  "nintendo-switch": "switch",
  "nintendo-switch-2": "switch2",
  switch2: "switch2",
};

function uniquePlatforms(keys: Iterable<PlatformKey>): PlatformKey[] {
  const set = new Set(keys);
  return ALL_PLATFORMS.filter((p) => set.has(p));
}

function overridePlatforms(game: RawgGame): PlatformKey[] | null {
  const bySlug = game.slug ? PLATFORM_OVERRIDES[game.slug] : undefined;
  if (bySlug) return uniquePlatforms(bySlug);
  const byId = PLATFORM_OVERRIDES[String(game.id)];
  if (byId) return uniquePlatforms(byId);
  return null;
}

function mapPlatforms(game: RawgGame): PlatformKey[] {
  const override = overridePlatforms(game);
  if (override) return override;

  const keys = new Set<PlatformKey>();

  for (const entry of game.platforms ?? []) {
    const byChild = CHILD_ID_TO_KEY[entry.platform.id];
    if (byChild) keys.add(byChild);
    const slug = entry.platform.slug?.toLowerCase();
    if (slug && CHILD_SLUG_TO_KEY[slug]) keys.add(CHILD_SLUG_TO_KEY[slug]);
    const name = entry.platform.name.toLowerCase();
    if (name.includes("switch 2")) keys.add("switch2");
  }

  for (const entry of game.parent_platforms ?? []) {
    const key = PARENT_ID_TO_KEY[entry.platform.id];
    if (key) keys.add(key);
  }

  return uniquePlatforms(keys);
}

export function mapRawgGame(game: RawgGame): GameRelease | null {
  if (!game.released) return null;
  const platforms = mapPlatforms(game);
  if (platforms.length === 0) return null;
  return {
    id: game.id,
    name: game.name,
    slug: game.slug ?? null,
    released: game.released,
    backgroundImage: game.background_image,
    platforms,
    metacritic:
      typeof game.metacritic === "number" ? game.metacritic : null,
    metacriticUser: null,
    // Canonical URL is resolved later via metacritic aliases / enrich
    metacriticUrl: null,
  };
}

function lastDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function monthDateRange(
  year: number,
  month: number,
): { start: string; end: string } {
  const start = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDay = lastDayOfMonth(year, month);
  const end = `${year}-${String(month).padStart(2, "0")}-${String(endDay).padStart(2, "0")}`;
  return { start, end };
}

/** Fetch all tracked-platform releases for a month (no platform filter). */
export async function fetchAllMonthReleases(options: {
  year: number;
  month: number;
  apiKey: string;
}): Promise<GameRelease[]> {
  const { year, month, apiKey } = options;
  const { start, end } = monthDateRange(year, month);

  const games: GameRelease[] = [];
  let page = 1;
  let hasNext = true;
  const maxPages = 12;

  while (hasNext && page <= maxPages) {
    const url = new URL("https://api.rawg.io/api/games");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("dates", `${start},${end}`);
    url.searchParams.set("ordering", "released");
    url.searchParams.set("page_size", "40");
    url.searchParams.set("page", String(page));

    let res: Response | null = null;
    let lastError = "";
    for (let attempt = 1; attempt <= 3; attempt++) {
      res = await fetch(url.toString(), { cache: "no-store" });
      if (res.ok) break;
      lastError = await res.text();
      if (res.status !== 429 && res.status < 500) break;
      await new Promise((r) => setTimeout(r, attempt * 800));
    }

    if (!res || !res.ok) {
      throw new Error(
        `RAWG API error ${res?.status ?? "?"}: ${lastError.slice(0, 200)}`,
      );
    }

    const data = (await res.json()) as RawgGamesResponse;
    for (const raw of data.results) {
      const mapped = mapRawgGame(raw);
      if (!mapped) continue;
      games.push(mapped);
    }

    hasNext = Boolean(data.next);
    page += 1;
  }

  const byId = new Map<number, GameRelease>();
  for (const game of games) {
    const existing = byId.get(game.id);
    if (!existing) {
      byId.set(game.id, game);
      continue;
    }
    byId.set(game.id, {
      ...existing,
      platforms: uniquePlatforms([
        ...existing.platforms,
        ...game.platforms,
      ]),
    });
  }

  return Array.from(byId.values()).sort((a, b) =>
    a.released.localeCompare(b.released),
  );
}

export async function fetchMonthReleases(options: {
  year: number;
  month: number;
  platforms: PlatformKey[];
  apiKey: string;
}): Promise<GameRelease[]> {
  const { platforms, ...rest } = options;
  if (platforms.length === 0) return [];
  const all = await fetchAllMonthReleases(rest);
  return all
    .map((game) => {
      const overlap = game.platforms.filter((p) => platforms.includes(p));
      if (overlap.length === 0) return null;
      return { ...game, platforms: overlap };
    })
    .filter((g): g is GameRelease => g != null);
}
