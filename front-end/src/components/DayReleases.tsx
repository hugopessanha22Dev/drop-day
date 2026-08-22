"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GameDetailLoader } from "@/components/GameDetailLoader";
import { MetacriticBadge } from "@/components/MetacriticBadge";
import { ReleaseStatusBadge } from "@/components/ReleaseStatusBadge";
import { formatReleaseDate } from "@/lib/calendar";
import { weekdayLabel } from "@/lib/params";
import { PLATFORM_META, ALL_PLATFORMS, type GameRelease, type PlatformKey } from "@/lib/types";

type Props = {
  date: string;
  games: GameRelease[];
  platforms: PlatformKey[];
  backHref: string;
  error: string | null;
};

export function DayReleases({
  date,
  games,
  platforms,
  backHref,
  error,
}: Props) {
  const [selected, setSelected] = useState<GameRelease | null>(null);
  const month = Number(date.slice(5, 7));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 animate-rise">
        <Link
          href={backHref}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] no-underline transition hover:text-[var(--accent-ink)]"
        >
          ← Voltar ao calendário
          <span className="text-[var(--muted)]/70">· mês {month}</span>
        </Link>

        <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[var(--accent)] uppercase">
          {weekdayLabel(date)}
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl leading-none font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
          {formatReleaseDate(date)}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          {games.length} lançamento{games.length === 1 ? "" : "s"} neste dia
          {platforms.length < ALL_PLATFORMS.length
            ? ` · filtros: ${platforms.map((p) => PLATFORM_META[p].label).join(", ")}`
            : ""}
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/10 px-5 py-6 text-sm text-red-100">
          <p className="font-semibold text-red-50">Não foi possível carregar</p>
          <p className="mt-1 opacity-90">{error}</p>
        </div>
      )}

      {!error && games.length === 0 && (
        <div className="hud-panel px-5 py-16 text-center animate-rise-delay">
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
            Sem drops neste dia
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Volte ao calendário ou ajuste os filtros de plataforma.
          </p>
          <Link
            href={backHref}
            className="mt-5 inline-flex rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[#041018] no-underline"
          >
            Ver calendário
          </Link>
        </div>
      )}

      {!error && games.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-rise-delay">
          {games.map((game, index) => (
            <li key={game.id} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
              <button
                type="button"
                onClick={() => setSelected(game)}
                className="game-card group w-full overflow-hidden text-left"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--ink-soft)]">
                  {game.backgroundImage ? (
                    <Image
                      src={game.backgroundImage}
                      alt={`Capa de ${game.name}`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[var(--muted)]">
                      Sem capa
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-solid)] via-transparent to-transparent opacity-90" />
                  <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1.5">
                    <ReleaseStatusBadge released={game.released} />
                    <MetacriticBadge
                      critic={game.metacritic}
                      user={game.metacriticUser}
                    />
                  </div>
                  <div className="absolute right-2 bottom-2 left-2">
                    <h2 className="font-[family-name:var(--font-display)] text-lg leading-tight font-bold text-white drop-shadow">
                      {game.name}
                    </h2>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 p-3">
                  {game.platforms.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                      style={{
                        background: `color-mix(in oklab, ${PLATFORM_META[p].color} 22%, transparent)`,
                        color: "var(--ink)",
                      }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ background: PLATFORM_META[p].color }}
                      />
                      {PLATFORM_META[p].label}
                    </span>
                  ))}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <GameDetailLoader game={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
