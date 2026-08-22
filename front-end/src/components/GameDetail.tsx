"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import {
  addGameComment,
  deleteGameComment,
  toggleWishlist,
} from "@/lib/user-actions";
import { formatReleaseDate } from "@/lib/calendar";
import { MetacriticScoreCard } from "@/components/MetacriticBadge";
import { BuyLinks } from "@/components/BuyLinks";
import { ReleaseStatusBadge } from "@/components/ReleaseStatusBadge";
import { PLATFORM_META, type GameRelease } from "@/lib/types";

export type CommentView = {
  id: string;
  body: string;
  createdAt: string;
  user: { id: string; name: string | null; image: string | null };
};

type Props = {
  game: GameRelease | null;
  onClose: () => void;
  isLoggedIn: boolean;
  currentUserId?: string | null;
  initiallyWishlisted?: boolean;
  initialComments?: CommentView[];
};

export function GameDetail({
  game,
  onClose,
  isLoggedIn,
  currentUserId = null,
  initiallyWishlisted = false,
  initialComments = [],
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [wishlisted, setWishlisted] = useState(initiallyWishlisted);
  const [comments, setComments] = useState(initialComments);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!game) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-detail-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[color-mix(in_oklab,white_12%,transparent)] bg-[var(--surface-solid)] shadow-2xl animate-in-fade"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[var(--ink-soft)]">
          {game.backgroundImage ? (
            <Image
              src={game.backgroundImage}
              alt={`Capa de ${game.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 512px) 100vw, 512px"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[var(--muted)]">
              Sem capa
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-solid)] via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 rounded-full bg-black/40 px-3 py-1 text-sm text-white backdrop-blur-sm hover:bg-black/55"
            aria-label="Fechar"
          >
            Esc
          </button>
        </div>

        <div className="relative -mt-10 px-5 pb-5">
          <h2
            id="game-detail-title"
            className="font-[family-name:var(--font-display)] text-2xl leading-tight font-bold tracking-tight text-[var(--ink)]"
          >
            {game.name}
          </h2>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <span>Lançamento · {formatReleaseDate(game.released)}</span>
            <ReleaseStatusBadge released={game.released} />
          </p>

          {(game.metacritic != null ||
            game.metacriticUser != null ||
            game.metacriticUrl) && (
            <div className="mt-4">
              <MetacriticScoreCard
                critic={game.metacritic}
                user={game.metacriticUser}
                url={game.metacriticUrl}
                size="md"
              />
            </div>
          )}

          <BuyLinks
            className="mt-4"
            links={game.storeLinks}
            gameName={game.name}
            platforms={game.platforms}
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {game.platforms.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  background: `color-mix(in oklab, ${PLATFORM_META[p].color} 20%, transparent)`,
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

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/jogo/${game.id}`}
              className="hud-btn !text-xs no-underline"
              onClick={onClose}
            >
              Página do jogo
            </Link>
            {isLoggedIn ? (
              <button
                type="button"
                disabled={pending}
                className={wishlisted ? "hud-btn-primary !text-xs" : "hud-btn !text-xs"}
                onClick={() =>
                  startTransition(async () => {
                    try {
                      const result = await toggleWishlist(game);
                      setWishlisted(result.wishlisted);
                      router.refresh();
                    } catch (err) {
                      setError(
                        err instanceof Error ? err.message : "Falha na wishlist",
                      );
                    }
                  })
                }
              >
                {wishlisted ? "Na lista de desejos ✓" : "Quero jogar"}
              </button>
            ) : (
              <Link href="/login" className="hud-btn !text-xs no-underline">
                Entre para salvar
              </Link>
            )}
          </div>

          <div className="mt-6 border-t border-[color-mix(in_oklab,var(--ink)_10%,transparent)] pt-4">
            <h3 className="mb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.12em] text-[var(--accent)] uppercase">
              Comentários
            </h3>

            {isLoggedIn ? (
              <form
                className="mb-4 space-y-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  startTransition(async () => {
                    try {
                      setError(null);
                      await addGameComment(game, body);
                      setBody("");
                      const data = await fetch(
                        `/api/games/${game.id}/engagement`,
                      ).then((r) => r.json());
                      if (Array.isArray(data.comments)) {
                        setComments(data.comments);
                      }
                      router.refresh();
                    } catch (err) {
                      setError(
                        err instanceof Error ? err.message : "Falha ao comentar",
                      );
                    }
                  });
                }}
              >
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={3}
                  maxLength={1000}
                  placeholder="O que você acha desse jogo?"
                  className="field-input resize-y text-sm"
                />
                <button
                  type="submit"
                  disabled={pending || body.trim().length < 2}
                  className="hud-btn-primary !text-xs"
                >
                  Comentar
                </button>
              </form>
            ) : (
              <p className="mb-4 text-sm text-[var(--muted)]">
                <Link href="/login" className="text-[var(--accent-ink)]">
                  Entre
                </Link>{" "}
                para comentar.
              </p>
            )}

            {error && <p className="mb-3 text-sm text-red-300">{error}</p>}

            <ul className="space-y-3">
              {comments.length === 0 && (
                <li className="text-sm text-[var(--muted)]">
                  Nenhum comentário ainda.
                </li>
              )}
              {comments.map((c) => (
                <li
                  key={c.id}
                  className="rounded-xl border border-[color-mix(in_oklab,var(--ink)_8%,transparent)] bg-[color-mix(in_oklab,var(--ink)_3%,transparent)] p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {c.user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={c.user.image}
                          alt=""
                          className="size-6 rounded-full"
                          referrerPolicy="no-referrer"
                        />
                      ) : null}
                      <span className="text-sm font-semibold text-[var(--ink)]">
                        {c.user.name ?? "Jogador"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <time className="text-[11px] text-[var(--muted)]">
                        {new Date(c.createdAt).toLocaleString("pt-BR")}
                      </time>
                      {currentUserId === c.user.id && (
                        <button
                          type="button"
                          className="text-[11px] text-red-300 hover:underline"
                          onClick={() =>
                            startTransition(async () => {
                              await deleteGameComment(c.id);
                              setComments((prev) =>
                                prev.filter((x) => x.id !== c.id),
                              );
                              router.refresh();
                            })
                          }
                        >
                          Apagar
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink)]/90 whitespace-pre-wrap">
                    {c.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
