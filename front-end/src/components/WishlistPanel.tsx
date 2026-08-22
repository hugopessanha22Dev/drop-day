"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { MetacriticBadge } from "@/components/MetacriticBadge";
import { ReleaseStatusBadge } from "@/components/ReleaseStatusBadge";
import {
  removeFromWishlist,
  updateWishlistNote,
} from "@/lib/user-actions";
import { PLATFORM_META, type PlatformKey } from "@/lib/types";

type Item = {
  id: string;
  note: string | null;
  game: {
    id: number;
    name: string;
    released: Date | null;
    backgroundImage: string | null;
    platforms: string[];
    metacritic: number | null;
    metacriticUser: number | null;
    metacriticUrl: string | null;
  };
};

type Props = { items: Item[] };

export function WishlistPanel({ items }: Props) {
  const [pending, startTransition] = useTransition();
  const [notes, setNotes] = useState<Record<number, string>>(() =>
    Object.fromEntries(items.map((i) => [i.game.id, i.note ?? ""])),
  );

  if (items.length === 0) {
    return (
      <div className="hud-panel px-5 py-12 text-center">
        <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--ink)]">
          Lista de desejos vazia
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Abra um jogo no calendário e toque em “Quero jogar”.
        </p>
        <Link href="/" className="mt-5 inline-flex hud-btn-primary no-underline">
          Ir ao calendário
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id} className="hud-panel overflow-hidden p-0 sm:flex">
          <div className="relative aspect-[16/10] w-full shrink-0 bg-[var(--ink-soft)] sm:aspect-auto sm:w-44">
            {item.game.backgroundImage ? (
              <Image
                src={item.game.backgroundImage}
                alt=""
                fill
                className="object-cover"
                sizes="176px"
                unoptimized
              />
            ) : null}
          </div>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <Link
                  href={`/jogo/${item.game.id}`}
                  className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--ink)] no-underline hover:text-[var(--accent-ink)]"
                >
                  {item.game.name}
                </Link>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.game.released && (
                    <ReleaseStatusBadge
                      released={item.game.released.toISOString().slice(0, 10)}
                    />
                  )}
                  <MetacriticBadge
                    critic={item.game.metacritic}
                    user={item.game.metacriticUser}
                    url={item.game.metacriticUrl}
                  />
                  {item.game.platforms.map((p) => {
                    const meta = PLATFORM_META[p as PlatformKey];
                    if (!meta) return null;
                    return (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                        style={{
                          background: `color-mix(in oklab, ${meta.color} 20%, transparent)`,
                        }}
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ background: meta.color }}
                        />
                        {meta.label}
                      </span>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                disabled={pending}
                className="hud-btn !text-xs"
                onClick={() =>
                  startTransition(async () => {
                    await removeFromWishlist(item.game.id);
                  })
                }
              >
                Remover
              </button>
            </div>

            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold tracking-[0.12em] text-[var(--muted)] uppercase">
                Por que quero jogar
              </span>
              <textarea
                rows={2}
                value={notes[item.game.id] ?? ""}
                onChange={(e) =>
                  setNotes((prev) => ({
                    ...prev,
                    [item.game.id]: e.target.value,
                  }))
                }
                onBlur={() =>
                  startTransition(async () => {
                    await updateWishlistNote(
                      item.game.id,
                      notes[item.game.id] ?? "",
                    );
                  })
                }
                placeholder="Ex.: multiplayer com amigos, hype do trailer…"
                className="field-input resize-y text-sm"
              />
            </label>
          </div>
        </li>
      ))}
    </ul>
  );
}
