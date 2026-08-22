/**
 * RAWG slugs that don't match Metacritic URLs.
 * Key = RAWG/store slug, value = Metacritic path slug.
 */
export const METACRITIC_SLUG_ALIASES: Record<string, string> = {
  "rythm-heaven-groove": "rhythm-heaven-groove",
  "rhythm-heaven-groove": "rhythm-heaven-groove",
};

export function resolveMetacriticSlug(slug: string): string {
  return METACRITIC_SLUG_ALIASES[slug] ?? slug;
}
