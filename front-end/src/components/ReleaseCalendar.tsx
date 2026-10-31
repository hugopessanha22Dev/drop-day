"use client";

import { PlatformFilters } from "@/components/PlatformFilters";
import { CalendarGrid } from "@/components/CalendarGrid";
import { buildMonthGrid, groupGamesByDate, monthLabel } from "@/lib/calendar";
import { calendarHref, defaultCalendarMonth } from "@/lib/params";
import {
  SUPPORTED_YEARS,
  type GameRelease,
  type PlatformKey,
} from "@/lib/types";
import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";

type Props = {
  year: number;
  month: number;
  platforms: PlatformKey[];
  games: GameRelease[];
  error: string | null;
  updatedAt?: string | null;
};

export function ReleaseCalendar({
  year,
  month,
  platforms,
  games,
  error,
  updatedAt = null,
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const navigate = useCallback(
    (
      nextMonth: number,
      nextPlatforms: PlatformKey[],
      nextYear: number = year,
    ) => {
      startTransition(() => {
        router.push(calendarHref(nextYear, nextMonth, nextPlatforms));
      });
    },
    [router, year],
  );

  const cells = buildMonthGrid(
    year,
    month,
    groupGamesByDate(games),
  );

  const canPrev = month > 1;
  const canNext = month < 12;

  return (
    <div className="flex w-full flex-1 flex-col px-3 py-8 sm:px-6 lg:px-10">
      <section className="hero-block mb-8 animate-rise">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
          <span className="live-dot" aria-hidden />
          Season {year}
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[0.95] font-bold tracking-tight text-[var(--ink)] sm:text-6xl">
          DropDay
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          O mapa de lançamentos do ano. Clique em um dia para ver todos os drops
          — PC, PlayStation, Xbox, Switch e Switch 2.
        </p>
      </section>

      <div className="hud-panel mb-6 p-4 sm:p-5 animate-rise-delay">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <label className="sr-only" htmlFor="calendar-year">
              Ano
            </label>
            <select
              id="calendar-year"
              value={year}
              disabled={isPending}
              onChange={(event) => {
                const nextYear = Number(event.target.value);
                const nextMonth = defaultCalendarMonth(nextYear);
                navigate(nextMonth, platforms, nextYear);
              }}
              className="hud-btn bg-[var(--surface-solid)]"
            >
              {SUPPORTED_YEARS.map((supportedYear) => (
                <option key={supportedYear} value={supportedYear}>
                  {supportedYear}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canPrev || isPending}
                onClick={() => navigate(month - 1, platforms)}
                className="hud-btn"
                aria-label="Mês anterior"
              >
                ←
              </button>
              <h2 className="min-w-[11rem] text-center font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                {monthLabel(year, month)}
              </h2>
              <button
                type="button"
                disabled={!canNext || isPending}
                onClick={() => navigate(month + 1, platforms)}
                className="hud-btn"
                aria-label="Próximo mês"
              >
                →
              </button>
            </div>
          </div>

          <PlatformFilters
            selected={platforms}
            onChange={(next) => navigate(month, next)}
          />
        </div>
      </div>

      {isPending && (
        <div className="mb-4 flex items-center gap-3 text-sm text-[var(--muted)]">
          <span className="size-2 animate-pulse rounded-full bg-[var(--accent)]" />
          Carregando drops…
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/10 px-5 py-6 text-sm text-red-100">
          <p className="font-semibold text-red-50">Não foi possível carregar</p>
          <p className="mt-1 opacity-90">{error}</p>
          <button
            type="button"
            onClick={() => navigate(month, platforms)}
            className="mt-4 rounded-lg bg-red-400/20 px-3 py-1.5 text-xs font-semibold text-red-50 hover:bg-red-400/30"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {!error && (
        <div
          className={`animate-rise-delay-2 transition-opacity duration-200 ${isPending ? "opacity-55" : "opacity-100"}`}
        >
          {games.length === 0 && (
            <div className="hud-panel mb-4 px-5 py-6 text-center">
              <p className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink)]">
                Nenhum lançamento neste mês
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Tente outro mês ou ajuste os filtros de plataforma.
              </p>
            </div>
          )}
          <CalendarGrid
            cells={cells}
            year={year}
            platforms={platforms}
          />
          <p className="mt-4 text-center text-xs text-[var(--muted)]">
            {games.length} lançamento{games.length === 1 ? "" : "s"} · clique no
            dia para ver tudo
            {updatedAt
              ? ` · sync ${new Date(updatedAt).toLocaleString("pt-BR")}`
              : ""}
          </p>
        </div>
      )}
    </div>
  );
}
