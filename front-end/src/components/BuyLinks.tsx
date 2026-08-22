import type { PlatformKey, StoreLink } from "@/lib/types";
import { getAffiliateBuyLinks } from "@/lib/affiliates";
import { fallbackStoreSearches } from "@/lib/stores";

type Props = {
  links?: StoreLink[] | null;
  gameName: string;
  platforms: PlatformKey[];
  className?: string;
};

function LinkRow({
  items,
  accent,
}: {
  items: StoreLink[];
  accent?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((store) => (
        <a
          key={`${store.id}-${store.url}`}
          href={store.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold no-underline transition ${
            accent
              ? "border-[color-mix(in_oklab,#ff6a00_35%,transparent)] bg-[color-mix(in_oklab,#ff6a00_14%,transparent)] text-[var(--ink)] hover:border-[#ff6a00]"
              : "border-[color-mix(in_oklab,var(--ink)_14%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
          }`}
        >
          {store.name}
          <span aria-hidden className="opacity-60">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

export function BuyLinks({
  links,
  gameName,
  platforms,
  className = "",
}: Props) {
  const official = links?.filter((l) => l.url) ?? [];
  const digital =
    official.length > 0
      ? official
      : fallbackStoreSearches({ name: gameName, platforms });
  const affiliates = getAffiliateBuyLinks(gameName);
  const usingFallback = official.length === 0 && digital.length > 0;

  if (digital.length === 0 && affiliates.length === 0) return null;

  return (
    <div className={`space-y-4 ${className}`}>
      {digital.length > 0 && (
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[var(--muted)] uppercase">
            Onde comprar (digital)
          </p>
          {usingFallback && (
            <p className="mb-2 text-xs text-[var(--muted)]">
              Link direto ainda não disponível — busca nas lojas:
            </p>
          )}
          <LinkRow items={digital} />
        </div>
      )}

      {affiliates.length > 0 && (
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[var(--muted)] uppercase">
            Amazon & Shopee
          </p>
          <p className="mb-2 text-xs text-[var(--muted)]">
            Busca automática pelo nome do jogo · links de afiliado
          </p>
          <LinkRow items={affiliates} accent />
        </div>
      )}
    </div>
  );
}
