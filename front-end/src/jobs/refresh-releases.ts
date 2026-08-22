import { writeMonthToCache } from "@/lib/releases-store";
import { fetchAllMonthReleases } from "@/lib/rawg";
import { enrichMetacriticScores, enrichStoreLinks, syncGamesToDatabase } from "@/lib/sync-games";
import { CALENDAR_YEAR } from "@/lib/types";

export const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

let running = false;
let started = false;
let tick = 0;
let lastRunAt: string | null = null;
let lastError: string | null = null;
let lastRefreshedMonths: number[] = [];
let timer: ReturnType<typeof setInterval> | null = null;

function currentCalendarMonth(): number {
  const now = new Date();
  if (now.getFullYear() === CALENDAR_YEAR) return now.getMonth() + 1;
  return 1;
}

function monthsForTick(n: number, bootstrap: boolean): number[] {
  const current = currentCalendarMonth();
  const next = current === 12 ? 1 : current + 1;
  if (bootstrap) {
    // Warm nearby months first, then the rest of the year
    const rest = Array.from({ length: 12 }, (_, i) => i + 1).filter(
      (m) => m !== current && m !== next,
    );
    return [current, next, ...rest];
  }
  const rotating = ((n - 1) % 12) + 1;
  return Array.from(new Set([current, next, rotating]));
}

export async function refreshReleaseMonths(
  months: number[],
  apiKey: string,
): Promise<{ months: number[]; gameCounts: Record<number, number> }> {
  const gameCounts: Record<number, number> = {};
  const okMonths: number[] = [];
  for (let i = 0; i < months.length; i++) {
    const month = months[i]!;
    try {
      const games = await fetchAllMonthReleases({
        year: CALENDAR_YEAR,
        month,
        apiKey,
      });
      await writeMonthToCache(month, games);
      try {
        const synced = await syncGamesToDatabase(games);
        console.log(`[refresh-job] mês ${month}: ${synced} jogos no Postgres`);
      } catch (dbErr) {
        const message = dbErr instanceof Error ? dbErr.message : String(dbErr);
        console.error(`[refresh-job] sync DB mês ${month} falhou: ${message}`);
      }
      gameCounts[month] = games.length;
      okMonths.push(month);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[refresh-job] mês ${month} falhou: ${message}`);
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
  months: number[];
  gameCounts: Record<number, number>;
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
      `[refresh-job] ok months=${result.months.join(",")} counts=${JSON.stringify(result.gameCounts)}`,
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
