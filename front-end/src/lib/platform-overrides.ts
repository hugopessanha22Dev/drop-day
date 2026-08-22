import type { PlatformKey } from "./types";

/**
 * RAWG often leaves upcoming Switch 2 titles without platform tags
 * (Switch 2 is not in their platforms list yet). Override by slug or id.
 */
export const PLATFORM_OVERRIDES: Record<string, PlatformKey[]> = {
  "splatoon-raiders": ["switch2"],
  "1017362": ["switch2"],
};
