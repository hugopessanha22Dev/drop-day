import { isGameReleased } from "@/lib/calendar";

type Props = {
  released: string;
  className?: string;
};

export function ReleaseStatusBadge({ released, className = "" }: Props) {
  const out = isGameReleased(released);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
        out
          ? "bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-[var(--accent-ink)]"
          : "bg-[color-mix(in_oklab,#ffb020_18%,transparent)] text-[#ffd48a]"
      } ${className}`}
    >
      {out ? "Lançado" : "Em breve"}
    </span>
  );
}
