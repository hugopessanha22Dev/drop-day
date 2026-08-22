import { PLATFORM_META, ALL_PLATFORMS } from "@/lib/types";

export function SiteFooter() {
  return (
    <footer className="site-footer mt-auto">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="footer-panel">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--ink)]">
                DropDay
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                Calendário de lançamentos multiplataforma. Acompanhe drops de
                PC, PlayStation, Xbox, Switch e Switch 2 em um só lugar.
              </p>
            </div>

            <div>
              <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[var(--muted)] uppercase">
                Plataformas
              </p>
              <ul className="flex flex-wrap gap-2">
                {ALL_PLATFORMS.map((key) => (
                  <li
                    key={key}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[color-mix(in_oklab,var(--ink)_10%,transparent)] bg-[color-mix(in_oklab,var(--surface)_80%,transparent)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]"
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: PLATFORM_META[key].color }}
                    />
                    {PLATFORM_META[key].label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[color-mix(in_oklab,var(--ink)_10%,transparent)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[var(--muted)]">
              Dados via RAWG · cache sync a cada 5 min
            </p>
            <p className="font-[family-name:var(--font-display)] text-[11px] tracking-[0.16em] text-[var(--accent)] uppercase">
              Press start · stay ready
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
