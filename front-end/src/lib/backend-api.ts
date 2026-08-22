import type { GameRelease, PlatformKey } from "./types";

type BackendGame = {
  id: number;
  slug?: string | null;
  name: string;
  released?: string | null;
  backgroundImage?: string | null;
  platforms?: string[] | null;
  metacritic?: number | null;
};

type BackendPage = {
  content: BackendGame[];
};

const supportedPlatforms = new Set<PlatformKey>([
  "pc",
  "playstation",
  "xbox",
  "switch",
  "switch2",
]);

function toPlatformKey(platform: string): PlatformKey | null {
  const key = platform.toLowerCase() as PlatformKey;
  return supportedPlatforms.has(key) ? key : null;
}

function toGameRelease(game: BackendGame): GameRelease | null {
  if (!game.released) return null;
  return {
    id: game.id,
    name: game.name,
    slug: game.slug ?? null,
    released: game.released,
    backgroundImage: game.backgroundImage ?? null,
    platforms: (game.platforms ?? [])
      .map(toPlatformKey)
      .filter((platform): platform is PlatformKey => platform !== null),
    metacritic: game.metacritic ?? null,
    metacriticUser: null,
    metacriticUrl: null,
    storeLinks: [],
  };
}

function monthDateRange(year: number, month: number): [string, string] {
  const monthValue = String(month).padStart(2, "0");
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return [
    `${year}-${monthValue}-01`,
    `${year}-${monthValue}-${String(lastDay).padStart(2, "0")}`,
  ];
}

export async function getGamesFromBackend(
  baseUrl: string,
  year: number,
  month: number,
): Promise<{ games: GameRelease[]; updatedAt: string }> {
  const [from, to] = monthDateRange(year, month);
  const url = new URL("/api/games", baseUrl);
  url.searchParams.set("from", from);
  url.searchParams.set("to", to);
  url.searchParams.set("size", "100");

  const response = await fetch(url, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`Backend API respondeu ${response.status}`);

  const page = (await response.json()) as BackendPage;
  return {
    games: page.content.map(toGameRelease).filter((game): game is GameRelease => game !== null),
    updatedAt: new Date().toISOString(),
  };
}