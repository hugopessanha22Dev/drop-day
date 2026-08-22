"use client";

import { useEffect, useState } from "react";
import {
  GameDetail,
  type CommentView,
} from "@/components/GameDetail";
import type { GameRelease } from "@/lib/types";

type Props = {
  game: GameRelease | null;
  onClose: () => void;
};

type Engagement = {
  isLoggedIn: boolean;
  currentUserId: string | null;
  wishlisted: boolean;
  comments: CommentView[];
};

type Bundle = {
  gameId: number;
  engagement: Engagement;
};

export function GameDetailLoader({ game, onClose }: Props) {
  const [bundle, setBundle] = useState<Bundle | null>(null);

  useEffect(() => {
    if (!game) return;
    const gameId = game.id;
    let cancelled = false;

    void fetch(`/api/games/${gameId}/engagement`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setBundle({
          gameId,
          engagement: {
            isLoggedIn: Boolean(data.isLoggedIn),
            currentUserId: data.currentUserId ?? null,
            wishlisted: Boolean(data.wishlisted),
            comments: Array.isArray(data.comments) ? data.comments : [],
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        setBundle({
          gameId,
          engagement: {
            isLoggedIn: false,
            currentUserId: null,
            wishlisted: false,
            comments: [],
          },
        });
      });

    return () => {
      cancelled = true;
    };
  }, [game]);

  if (!game) return null;

  if (!bundle || bundle.gameId !== game.id) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
        <p className="text-sm text-[var(--muted)]">Carregando…</p>
      </div>
    );
  }

  const { engagement } = bundle;

  return (
    <GameDetail
      key={game.id}
      game={game}
      onClose={onClose}
      isLoggedIn={engagement.isLoggedIn}
      currentUserId={engagement.currentUserId}
      initiallyWishlisted={engagement.wishlisted}
      initialComments={engagement.comments}
    />
  );
}
