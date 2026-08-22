import type { GameRelease } from "./types";

export type CalendarCell = {
  date: string | null;
  day: number | null;
  isCurrentMonth: boolean;
  games: GameRelease[];
};

export function buildMonthGrid(
  year: number,
  month: number,
  gamesByDate: Map<string, GameRelease[]>,
): CalendarCell[] {
  const first = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  // Sunday = 0
  const startWeekday = first.getDay();

  const cells: CalendarCell[] = [];

  for (let i = 0; i < startWeekday; i++) {
    cells.push({ date: null, day: null, isCurrentMonth: false, games: [] });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push({
      date,
      day,
      isCurrentMonth: true,
      games: gamesByDate.get(date) ?? [],
    });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ date: null, day: null, isCurrentMonth: false, games: [] });
  }

  return cells;
}

export function groupGamesByDate(
  games: GameRelease[],
): Map<string, GameRelease[]> {
  const map = new Map<string, GameRelease[]>();
  for (const game of games) {
    const key = game.released.slice(0, 10);
    const list = map.get(key) ?? [];
    list.push(game);
    map.set(key, list);
  }
  return map;
}

export function monthLabel(year: number, month: number, locale = "pt-BR"): string {
  const date = new Date(year, month - 1, 1);
  const label = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatReleaseDate(iso: string, locale = "pt-BR"): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Compare YYYY-MM-DD with today's local date */
export function isGameReleased(iso: string, now = new Date()): boolean {
  const released = iso.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(released)) return false;
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return released <= today;
}

export function metacriticTone(score: number): "high" | "mid" | "low" {
  if (score >= 75) return "high";
  if (score >= 50) return "mid";
  return "low";
}
