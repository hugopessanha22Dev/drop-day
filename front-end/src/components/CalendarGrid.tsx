"use client";

import Image from "next/image";
import Link from "next/link";
import { MetacriticBadge } from "@/components/MetacriticBadge";
import { PLATFORM_META, type GameRelease, type PlatformKey } from "@/lib/types";
import { isGameReleased } from "@/lib/calendar";
import { platformsToParam } from "@/lib/params";

type Props = {
  cells: {
    date: string | null;
    day: number | null;
    isCurrentMonth: boolean;
    games: GameRelease[];
  }[];
  platforms: PlatformKey[];
};

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const VISIBLE_GAMES = 3;

function PlatformDots({ platforms }: { platforms: PlatformKey[] }) {
  return (
    <span className="mt-0.5 flex gap-0.5" aria-hidden>
      {platforms.map((p) => (
        <span
          key={p}
          className="size-1.5 rounded-full"
          style={{ background: PLATFORM_META[p].color }}
          title={PLATFORM_META[p].label}
        />
      ))}
    </span>
  );
}

function GameThumb({ game, compact = false }: { game: GameRelease; compact?: boolean }) {
  if (!game.backgroundImage) {
    return (
      <span
        className={compact
          ? "block h-8 w-14 shrink-0 rounded bg-[color-mix(in_oklab,var(--ink)_12%,transparent)]"
          : "block aspect-[16/5] w-full rounded bg-[color-mix(in_oklab,var(--ink)_12%,transparent)]"}
        aria-hidden
      />
    );
  }

  return (
    <span
      className={compact
        ? "relative block h-8 w-14 shrink-0 overflow-hidden rounded bg-[var(--ink-soft)]"
        : "relative block aspect-[16/5] w-full overflow-hidden rounded bg-[var(--ink-soft)]"}
    >
      <Image
        src={game.backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes={compact ? "56px" : "160px"}
        unoptimized
      />
    </span>
  );
}

export function CalendarGrid({ cells, platforms }: Props) {
  const q = platformsToParam(platforms);

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[920px]">
        <div className="mb-3 grid grid-cols-7 gap-2.5">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="flex items-center justify-start px-2 py-2 text-left text-base font-bold tracking-[0.1em] uppercase text-[var(--muted)]"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2.5">
          {cells.map((cell, index) => {
            if (!cell.isCurrentMonth || cell.day === null || !cell.date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="day-cell day-cell-empty min-h-[178px]"
                />
              );
            }

            const hasGames = cell.games.length > 0;
            const hasSingleGame = cell.games.length === 1;
            const singleGame = cell.games[0];

            return (
              <Link
                key={cell.date}
                href={`/dia/${cell.date}?platforms=${encodeURIComponent(q)}`}
                className={`day-cell group relative flex no-underline transition duration-200 ${hasSingleGame ? "aspect-square overflow-hidden p-0" : "min-h-[178px] flex-col p-3"} ${hasGames ? "day-cell-hot" : ""}`}
              >
                {hasSingleGame && singleGame && (
                  <>
                    {singleGame.backgroundImage && (
                      <Image
                        src={singleGame.backgroundImage}
                        alt=""
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 14vw, 160px"
                        unoptimized
                      />
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-[var(--surface-solid)] via-[var(--surface-solid)]/25 to-transparent" />
                  </>
                )}

                <div
                  className={`mb-1.5 flex items-center justify-between ${hasSingleGame ? "relative z-10 w-full px-3 pt-3" : ""}`}
                >
                  <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink)] group-hover:text-[var(--accent-ink)]">
                    {cell.day}
                  </span>
                  {hasGames && (
                    <span className="rounded-full bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                      {cell.games.length}
                    </span>
                  )}
                </div>

                {hasSingleGame && singleGame ? (
                  <div className="absolute inset-x-0 bottom-0 z-10 p-3">
                    <p className="line-clamp-3 text-sm leading-tight font-bold text-white drop-shadow sm:text-base">
                      {singleGame.name}
                    </p>
                    <span className="mt-1 flex flex-wrap items-center gap-1">
                      <PlatformDots platforms={singleGame.platforms} />
                      {isGameReleased(singleGame.released) && (
                        <span className="text-[9px] font-bold tracking-wide text-[var(--accent)] uppercase">
                          Out
                        </span>
                      )}
                      {(singleGame.metacritic != null ||
                        singleGame.metacriticUser != null) && (
                        <MetacriticBadge
                          critic={singleGame.metacritic}
                          user={singleGame.metacriticUser}
                        />
                      )}
                    </span>
                  </div>
                ) : (
                  <ul className="flex flex-1 flex-col gap-2 overflow-hidden">
                  {cell.games.slice(0, VISIBLE_GAMES).map((game) => (
                      <li
                        key={game.id}
                        className="overflow-hidden rounded-md border border-[color-mix(in_oklab,var(--ink)_8%,transparent)] bg-[color-mix(in_oklab,var(--surface-solid)_45%,transparent)] p-1"
                      >
                        <GameThumb game={game} compact={cell.games.length > 2} />
                        <span className="block min-w-0 px-1 pt-1">
                          <span
                            className={`line-clamp-2 leading-tight text-[var(--ink)] ${cell.games.length > 1 ? "text-sm font-bold" : "text-xs font-semibold"}`}
                          >
                            {game.name}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-1">
                            <PlatformDots platforms={game.platforms} />
                            {isGameReleased(game.released) && (
                              <span className="text-[9px] font-bold tracking-wide text-[var(--accent)] uppercase">
                                Out
                              </span>
                            )}
                            {(game.metacritic != null ||
                              game.metacriticUser != null) && (
                              <MetacriticBadge
                                critic={game.metacritic}
                                user={game.metacriticUser}
                              />
                            )}
                          </span>
                        </span>
                      </li>
                  ))}
                  {cell.games.length > VISIBLE_GAMES && (
                    <li className="px-1 text-[10px] font-medium text-[var(--accent)]">
                      +{cell.games.length - VISIBLE_GAMES} no dia →
                    </li>
                  )}
                  </ul>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
