"use client";

import {
  criticLabel,
  criticTone,
  userLabel,
  userTone,
} from "@/lib/metacritic";

type Props = {
  critic: number | null | undefined;
  user: number | null | undefined;
  url?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
};

function toneBg(tone: "high" | "mid" | "low", shape: "square" | "circle") {
  const color =
    tone === "high" ? "#00ce7a" : tone === "mid" ? "#ffcc33" : "#ff6874";
  return {
    background: color,
    color: "#111",
    borderRadius: shape === "circle" ? "999px" : shape === "square" ? "4px" : "4px",
  };
}

function MetacriticWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex items-center justify-center rounded-[3px] bg-[#ffcc33] font-black text-[#111] ${
          compact ? "size-5 text-[11px]" : "size-6 text-xs"
        }`}
        aria-hidden
      >
        M
      </span>
      <span
        className={`font-bold tracking-tight text-[var(--ink)] ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        metacritic
      </span>
    </span>
  );
}

export function MetacriticScoreCard({
  critic,
  user,
  url,
  size = "md",
  className = "",
}: Props) {
  if (critic == null && user == null && !url) return null;

  const box =
    size === "lg"
      ? "size-[4.5rem] text-3xl"
      : size === "md"
        ? "size-14 text-2xl"
        : "size-10 text-base";

  const criticStyle =
    critic != null
      ? toneBg(criticTone(critic), "square")
      : {
          background: "#2a2a2a",
          color: "#999",
          borderRadius: "4px",
        };
  const userStyle =
    user != null
      ? toneBg(userTone(user), "circle")
      : {
          background: "#2a2a2a",
          color: "#999",
          borderRadius: "999px",
        };

  const content = (
    <div
      className={`rounded-xl border border-[color-mix(in_oklab,var(--ink)_12%,transparent)] bg-[#111] p-3 sm:p-4 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <MetacriticWordmark compact={size === "sm"} />
        {url && (
          <span className="text-[10px] font-semibold tracking-[0.14em] text-[#ffcc33] uppercase">
            Ver no site →
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-5">
        <div className="flex items-center gap-3">
          <div
            className={`${box} flex items-center justify-center font-bold`}
            style={criticStyle}
            title={
              critic != null ? `Metascore ${critic} out of 100` : "Sem Metascore"
            }
          >
            {critic != null ? critic : "tbd"}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#bbb] uppercase">
              Metascore
            </p>
            <p className="text-xs font-semibold text-white">
              {critic != null ? criticLabel(critic) : "Aguardando notas"}
            </p>
            <p className="text-[11px] text-[#888]">Mídia especializada</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`${box} flex items-center justify-center font-bold`}
            style={userStyle}
            title={
              user != null ? `User score ${user} out of 10` : "Sem User Score"
            }
          >
            {user != null ? user.toFixed(user % 1 === 0 ? 0 : 1) : "tbd"}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#bbb] uppercase">
              User Score
            </p>
            <p className="text-xs font-semibold text-white">
              {user != null ? userLabel(user) : "Aguardando notas"}
            </p>
            <p className="text-[11px] text-[#888]">Avaliação dos usuários</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (!url) return content;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block no-underline transition hover:brightness-110"
    >
      {content}
    </a>
  );
}

/** Compact chip for calendar cells */
export function MetacriticBadge({
  critic,
  user,
  url,
  className = "",
}: {
  critic?: number | null;
  user?: number | null;
  url?: string | null;
  className?: string;
}) {
  if (critic == null && user == null) return null;
  const tone = critic != null ? criticTone(critic) : user != null ? userTone(user) : "mid";
  const bg =
    tone === "high" ? "#00ce7a" : tone === "mid" ? "#ffcc33" : "#ff6874";

  const inner = (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold text-[#111] ${className}`}
      style={{ background: bg }}
      title={
        [
          critic != null ? `Metascore ${critic}` : null,
          user != null ? `User ${user}` : null,
        ]
          .filter(Boolean)
          .join(" · ") || "Metacritic"
      }
    >
      <span className="rounded-[2px] bg-black/15 px-0.5">M</span>
      {critic != null ? critic : "—"}
      {user != null && (
        <span className="opacity-80">/ {user.toFixed(user % 1 === 0 ? 0 : 1)}</span>
      )}
    </span>
  );

  if (!url) return inner;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex no-underline"
      onClick={(e) => e.stopPropagation()}
    >
      {inner}
    </a>
  );
}
