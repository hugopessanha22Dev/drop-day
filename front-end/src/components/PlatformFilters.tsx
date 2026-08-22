"use client";

import {
  ALL_PLATFORMS,
  PLATFORM_META,
  type PlatformKey,
} from "@/lib/types";

type Props = {
  selected: PlatformKey[];
  onChange: (next: PlatformKey[]) => void;
};

export function PlatformFilters({ selected, onChange }: Props) {
  function toggle(key: PlatformKey) {
    if (selected.includes(key)) {
      if (selected.length === 1) return;
      onChange(selected.filter((p) => p !== key));
      return;
    }
    onChange([...selected, key]);
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Plataformas">
      {ALL_PLATFORMS.map((key) => {
        const meta = PLATFORM_META[key];
        const active = selected.includes(key);
        return (
          <button
            key={key}
            type="button"
            onClick={() => toggle(key)}
            aria-pressed={active}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200"
            style={{
              borderColor: active ? meta.color : "color-mix(in oklab, var(--ink) 18%, transparent)",
              background: active
                ? `color-mix(in oklab, ${meta.color} 22%, transparent)`
                : "transparent",
              color: active ? "var(--ink)" : "var(--muted)",
              opacity: active ? 1 : 0.7,
            }}
          >
            <span
              className="size-2 rounded-full"
              style={{ background: meta.color }}
              aria-hidden
            />
            {meta.label}
          </button>
        );
      })}
    </div>
  );
}
