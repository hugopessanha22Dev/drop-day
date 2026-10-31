import { writeMonthToCache } from "@/lib/releases-store";
import { fetchAllMonthReleases } from "@/lib/rawg";
import { enrichMetacriticScores, enrichStoreLinks, syncGamesToDatabase } from "@/lib/sync-games";
import {
  getDefaultYear,
  isSupportedYear,
  SUPPORTED_YEARS,
} from "@/lib/types";

export const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export type MonthRefresh = {
  year: (typeof SUPPORTED_YEARS)[number];
  month: number;
};

let running = false;
let started = false;
let tick = 0;
let lastRunAt: string | null = null;
let lastError: string | null = null;
let lastRefreshedMonths: MonthRefresh[] = [];
let timer: ReturnType<typeof setInterval> | null = null;

function currentCalendar(now: Date): {
  year: MonthRefresh["year"];
  month: number;
} {
  const calendarYear = now.getFullYear();
  if (isSupportedYear(calendarYear)) {
    return { year: calendarYear, month: now.getMonth() + 1 };
  }
  return { year: getDefaultYear(), month: 1 };
}

export function monthsForTick(
  n: number,
  bootstrap: boolean,
  now = new Date(),
): MonthRefresh[] {
  const { year: currentYear, month: currentMonth } = currentCalendar(now);
  const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
  const years = [
    currentYear,
    ...SUPPORTED_YEARS.filter((year) => year !== currentYear),
  ];

  if (bootstrap) {
    return years.flatMap((year) => {
      if (year !== currentYear) {
        return Array.from({ length: 12 }, (_, index) => ({
          year,
          month: index + 1,
        }));
      }

      const rest = Array.from({ length: 12 }, (_, index) => index + 1).filter(
        (month) => month !== currentMonth && month !== nextMonth,
      );
      return [currentMonth, nextMonth, ...rest].map((month) => ({
        year,
        month,
      }));
    });
  }

  const rotatingMonth = ((n - 1) % 12) + 1;
  return years.flatMap((year) => {
    const priority = year === currentYear ? [currentMonth, nextMonth] : [1, 2];
    return [...new Set([...priority, rotatingMonth])].map((month) => ({
      year,
      month,
    }));
  });
}

export async function refreshReleaseMonths(
  months: MonthRefresh[],
  apiKey: string,
): Promise<{ months: MonthRefresh[]; gameCounts: Record<string, number> }> {
  const gameCounts: Record<string, number> = {};
  const okMonths: MonthRefresh[] = [];
  for (let i = 0; i < months.length; i++) {
    const target = months[i]!;
    const { year, month } = target;
    try {
      const games = await fetchAllMonthReleases({
        year,
        month,
        apiKey,
      });
      await writeMonthToCache(year, month, games);
      try {
        const synced = await syncGamesToDatabase(games);
        console.log(
          `[refresh-job] ${year}-${String(month).padStart(2, "0")}: ${synced} jogos no Postgres`,
        );
      } catch (dbErr) {
        const message = dbErr instanceof Error ? dbErr.message : String(dbErr);
        console.error(
          `[refresh-job] sync DB ${year}-${String(month).padStart(2, "0")} falhou: ${message}`,
        );
      }
      gameCounts[`${year}-${String(month).padStart(2, "0")}`] = games.length;
      okMonths.push(target);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(
        `[refresh-job] ${year}-${String(month).padStart(2, "0")} falhou: ${message}`,
      );
    }
    if (i < months.length - 1) {
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  if (okMonths.length === 0) {
    throw new Error("Nenhum mês foi atualizado");
  }

  try {
    const enriched = await enrichMetacriticScores({ limit: 30 });
    console.log(`[refresh-job] metacritic enrich: ${enriched} jogos`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[refresh-job] metacritic enrich falhou: ${message}`);
  }

  try {
    const stores = await enrichStoreLinks({ limit: 25 });
    console.log(`[refresh-job] store links: ${stores} jogos`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[refresh-job] store links falhou: ${message}`);
  }

  return { months: okMonths, gameCounts };
}

export async function runRefreshJob(options?: {
  bootstrap?: boolean;
  apiKey?: string;
}): Promise<{
  ok: boolean;
  months: MonthRefresh[];
  gameCounts: Record<string, number>;
  error?: string;
}> {
  if (running) {
    return {
      ok: false,
      months: [],
      gameCounts: {},
      error: "Refresh já em andamento",
    };
  }

  const apiKey = options?.apiKey ?? process.env.RAWG_API_KEY;
  if (!apiKey) {
    const error = "RAWG_API_KEY não configurada";
    lastError = error;
    return { ok: false, months: [], gameCounts: {}, error };
  }

  running = true;
  const bootstrap = options?.bootstrap ?? false;
  const months = monthsForTick(tick + 1, bootstrap);

  try {
    const result = await refreshReleaseMonths(months, apiKey);
    tick += 1;
    lastRunAt = new Date().toISOString();
    lastError = null;
    lastRefreshedMonths = result.months;
    console.log(
      `[refresh-job] ok months=${result.months.map(({ year, month }) => `${year}-${String(month).padStart(2, "0")}`).join(",")} counts=${JSON.stringify(result.gameCounts)}`,
    );
    return { ok: true, ...result };
  } catch (err) {
    const error = err instanceof Error ? err.message : "Falha no refresh";
    lastError = error;
    console.error(`[refresh-job] error: ${error}`);
    return { ok: false, months, gameCounts: {}, error };
  } finally {
    running = false;
  }
}

export function getRefreshJobStatus() {
  return {
    started,
    running,
    intervalMs: REFRESH_INTERVAL_MS,
    lastRunAt,
    lastError,
    lastRefreshedMonths,
    tick,
  };
}

export function startRefreshJob() {
  if (started) return getRefreshJobStatus();
  if (
    process.env.REFRESH_JOB_ENABLED === "false" ||
    process.env.NODE_ENV === "production"
  ) {
    console.log("[refresh-job] desabilitado (REFRESH_JOB_ENABLED=false)");
    return getRefreshJobStatus();
  }

  started = true;
  console.log(
    `[refresh-job] iniciado — intervalo ${REFRESH_INTERVAL_MS / 60000} min`,
  );

  // Bootstrap full year, then keep a rolling refresh every 5 minutes
  void runRefreshJob({ bootstrap: true });
  timer = setInterval(() => {
    void runRefreshJob({ bootstrap: false });
  }, REFRESH_INTERVAL_MS);

  if (typeof timer === "object" && "unref" in timer) {
    timer.unref();
  }

  return getRefreshJobStatus();
}

export function stopRefreshJob() {
  if (timer) clearInterval(timer);
  timer = null;
  started = false;
}
