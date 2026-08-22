"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { CommentView } from "@/components/GameDetail";
import {
  addGameComment,
  deleteGameComment,
  toggleWishlist,
  updateWishlistNote,
} from "@/lib/user-actions";
import type { GameRelease } from "@/lib/types";

type Props = {
  game: GameRelease;
  isLoggedIn: boolean;
  currentUserId: string | null;
  initiallyWishlisted: boolean;
  initialComments: CommentView[];
  initialNote: string;
};

export function GamePageActions({
  game,
  isLoggedIn,
  currentUserId,
  initiallyWishlisted,
  initialComments,
  initialNote,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [wishlisted, setWishlisted] = useState(initiallyWishlisted);
  const [note, setNote] = useState(initialNote);
  const [comments, setComments] = useState(initialComments);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {isLoggedIn ? (
          <button
            type="button"
            disabled={pending}
            className={wishlisted ? "hud-btn-primary" : "hud-btn"}
            onClick={() =>
              startTransition(async () => {
                try {
                  const result = await toggleWishlist(game, note);
                  setWishlisted(result.wishlisted);
                  router.refresh();
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Erro");
                }
              })
            }
          >
            {wishlisted ? "Na lista de desejos ✓" : "Quero jogar"}
          </button>
        ) : (
          <Link href="/login" className="hud-btn-primary no-underline">
            Entre para adicionar à lista
          </Link>
        )}
        <Link href="/conta?tab=wishlist" className="hud-btn no-underline">
          Minha lista
        </Link>
      </div>

      {isLoggedIn && wishlisted && (
        <label className="block max-w-xl">
          <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase">
            Por que quero jogar
          </span>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={() =>
              startTransition(async () => {
                await updateWishlistNote(game.id, note);
              })
            }
            className="field-input resize-y"
            placeholder="Escreva uma nota para você…"
          />
        </label>
      )}

      <section>
        <h2 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
          Comentários
        </h2>

        {isLoggedIn ? (
          <form
            className="mb-5 max-w-xl space-y-2"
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
                  setError(err instanceof Error ? err.message : "Erro");
                }
              });
            }}
          >
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              maxLength={1000}
              placeholder="Comente sobre o jogo…"
              className="field-input resize-y"
            />
            <button
              type="submit"
              disabled={pending || body.trim().length < 2}
              className="hud-btn-primary !text-sm"
            >
              Publicar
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
            <li className="text-sm text-[var(--muted)]">Nenhum comentário ainda.</li>
          )}
          {comments.map((c) => (
            <li
              key={c.id}
              className="rounded-xl border border-[color-mix(in_oklab,var(--ink)_8%,transparent)] bg-[color-mix(in_oklab,var(--ink)_3%,transparent)] p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {c.user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.user.image}
                      alt=""
                      className="size-7 rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  ) : null}
                  <span className="text-sm font-semibold">{c.user.name ?? "Jogador"}</span>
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
                          setComments((prev) => prev.filter((x) => x.id !== c.id));
                          router.refresh();
                        })
                      }
                    >
                      Apagar
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
