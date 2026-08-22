import type { PlatformKey, StoreLink } from "@/lib/types";

export type { StoreLink };

const STORE_META: Record<number, { name: string; order: number }> = {
  1: { name: "Steam", order: 1 },
  11: { name: "Epic Games", order: 2 },
  5: { name: "GOG", order: 3 },
  3: { name: "PlayStation Store", order: 4 },
  2: { name: "Xbox / Microsoft", order: 5 },
  7: { name: "Xbox Store", order: 6 },
  6: { name: "Nintendo eShop", order: 7 },
  9: { name: "itch.io", order: 8 },
  4: { name: "App Store", order: 9 },
  8: { name: "Google Play", order: 10 },
};

type RawgStoreRow = {
  id: number;
  store_id: number;
  url: string;
};

type RawgStoresResponse = {
  results?: RawgStoreRow[];
};

function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    return u.toString();
  } catch {
    return url;
  }
}

export function parseStoreLinks(value: unknown): StoreLink[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((row) => {
      if (!row || typeof row !== "object") return null;
      const r = row as Record<string, unknown>;
      if (
        typeof r.id !== "number" ||
        typeof r.name !== "string" ||
        typeof r.url !== "string"
      ) {
        return null;
      }
      return { id: r.id, name: r.name, url: r.url };
    })
    .filter((x): x is StoreLink => x != null);
}

export async function fetchRawgStoreLinks(
  gameId: number,
  apiKey: string,
): Promise<StoreLink[]> {
  const url = new URL(`https://api.rawg.io/api/games/${gameId}/stores`);
  url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString(), {
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) return [];

  const data = (await res.json()) as RawgStoresResponse;
  const byStore = new Map<number, StoreLink>();

  for (const row of data.results ?? []) {
    const meta = STORE_META[row.store_id];
    if (!meta || !row.url) continue;
    // Keep first URL per store
    if (byStore.has(row.store_id)) continue;
    byStore.set(row.store_id, {
      id: row.store_id,
      name: meta.name,
      url: normalizeUrl(row.url),
    });
  }

  return Array.from(byStore.values()).sort(
    (a, b) =>
      (STORE_META[a.id]?.order ?? 99) - (STORE_META[b.id]?.order ?? 99),
  );
}

/** Search fallbacks when RAWG has no direct product URL yet. */
export function fallbackStoreSearches(options: {
  name: string;
  platforms: PlatformKey[];
}): StoreLink[] {
  const q = encodeURIComponent(options.name);
  const links: StoreLink[] = [];
  const { platforms } = options;

  if (platforms.includes("pc")) {
    links.push({
      id: 101,
      name: "Steam (busca)",
      url: `https://store.steampowered.com/search/?term=${q}`,
    });
    links.push({
      id: 111,
      name: "Epic (busca)",
      url: `https://store.epicgames.com/en-US/browse?q=${q}`,
    });
  }
  if (platforms.includes("playstation")) {
    links.push({
      id: 103,
      name: "PlayStation (busca)",
      url: `https://store.playstation.com/search/${q}`,
    });
  }
  if (platforms.includes("xbox")) {
    links.push({
      id: 102,
      name: "Xbox (busca)",
      url: `https://www.xbox.com/en-US/search?q=${q}`,
    });
  }
  if (platforms.includes("switch") || platforms.includes("switch2")) {
    links.push({
      id: 106,
      name: "Nintendo eShop (busca)",
      url: `https://www.nintendo.com/us/search/#q=${q}&t=allProducts`,
    });
  }

  return links;
}
