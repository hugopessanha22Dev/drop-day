import {
  ALL_PLATFORMS,
  CALENDAR_YEAR,
  type PlatformKey,
} from "./types";

export function parsePlatformsParam(
  value: string | null | undefined,
): PlatformKey[] {
  if (!value) return [...ALL_PLATFORMS];
  const parts = value.split(",").map((p) => p.trim().toLowerCase());
  const valid = parts.filter((p): p is PlatformKey =>
    ALL_PLATFORMS.includes(p as PlatformKey),
  );
  return valid.length > 0 ? valid : [...ALL_PLATFORMS];
}

export function platformsToParam(platforms: PlatformKey[]): string {
  return platforms.join(",");
}

/** Validate YYYY-MM-DD within CALENDAR_YEAR */
export function parseDayParam(
  value: string,
): { year: number; month: number; day: number; iso: string } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year !== CALENDAR_YEAR || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return { year, month, day, iso: value };
}

export function weekdayLabel(iso: string, locale = "pt-BR"): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const label = new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}
