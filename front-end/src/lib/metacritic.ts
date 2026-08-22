import { resolveMetacriticSlug } from "@/lib/metacritic-slugs";

export type MetacriticScores = {
  critic: number | null;
  user: number | null;
  url: string;
};

export function metacriticGameUrl(slug: string): string {
  return `https://www.metacritic.com/game/${resolveMetacriticSlug(slug)}/`;
}

function toNum(value: string | undefined | null): number | null {
  if (!value || value === "null") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

async function fetchHtml(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        accept: "text/html",
      },
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

/** Prefer Metacritic's own global aggregate (not related games / individual reviews). */
function parseGlobalScore(
  html: string,
  kind: "Metascore" | "User score",
): number | null {
  const patterns = [
    new RegExp(
      `title="${kind} ([0-9.]+) out of[^"]*"[^>]*data-testid="global-score-value-wrapper"`,
      "i",
    ),
    new RegExp(
      `data-testid="global-score-value-wrapper"[^>]*title="${kind} ([0-9.]+) out of`,
      "i",
    ),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    const n = toNum(match?.[1]);
    if (n != null) return n;
  }
  return null;
}

/** Platform hero metascores for this game (xlarge squares). */
function parsePlatformCritic(html: string): number | null {
  const scores = [
    ...html.matchAll(
      /c-siteReviewScore_xlarge c-siteReviewScore_square[\s\S]{0,220}?title="Metascore ([0-9.]+) out of 100"/gi,
    ),
  ]
    .map((m) => toNum(m[1]))
    .filter((n): n is number => n != null);

  if (scores.length === 0) return null;
  // First xlarge is typically the primary/featured platform aggregate
  return scores[0] ?? null;
}

export async function fetchMetacriticScores(
  slug: string,
  knownCritic?: number | null,
): Promise<MetacriticScores | null> {
  const url = metacriticGameUrl(slug);
  const mainHtml = await fetchHtml(url);
  if (!mainHtml) return null;

  const critic =
    parseGlobalScore(mainHtml, "Metascore") ??
    parsePlatformCritic(mainHtml) ??
    knownCritic ??
    null;

  let user = parseGlobalScore(mainHtml, "User score");

  if (user == null) {
    const platforms = [
      "pc",
      "playstation-5",
      "xbox-series-x",
      "nintendo-switch",
      "nintendo-switch-2",
      "playstation-4",
    ];
    for (const platform of platforms) {
      const userHtml = await fetchHtml(
        `${url}user-reviews/?platform=${platform}`,
      );
      if (!userHtml) continue;
      user =
        parseGlobalScore(userHtml, "User score") ??
        toNum(
          userHtml.match(
            /c-siteReviewScore_xlarge c-siteReviewScore_circle[\s\S]{0,220}?title="User score ([0-9.]+) out of 10"/i,
          )?.[1],
        );
      if (user != null) break;
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  return { critic, user, url };
}

/** Metascore 0-100 color bands (same idea as Metacritic). */
export function criticTone(score: number): "high" | "mid" | "low" {
  if (score >= 75) return "high";
  if (score >= 50) return "mid";
  return "low";
}

/** User score 0-10 color bands. */
export function userTone(score: number): "high" | "mid" | "low" {
  if (score >= 7.5) return "high";
  if (score >= 5) return "mid";
  return "low";
}

export function criticLabel(score: number): string {
  if (score >= 90) return "Universal Acclaim";
  if (score >= 75) return "Generally Favorable";
  if (score >= 50) return "Mixed or Average";
  if (score >= 20) return "Generally Unfavorable";
  return "Overwhelming Dislike";
}

export function userLabel(score: number): string {
  if (score >= 9) return "Universal Acclaim";
  if (score >= 7.5) return "Generally Favorable";
  if (score >= 5) return "Mixed or Average";
  if (score >= 2) return "Generally Unfavorable";
  return "Overwhelming Dislike";
}
