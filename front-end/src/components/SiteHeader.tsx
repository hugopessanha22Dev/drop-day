import Link from "next/link";
import { auth } from "@/auth";
import { logout } from "@/lib/auth-actions";
import { Suspense } from "react";
import { SiteHeaderYear } from "@/components/SiteHeaderYear";

export async function SiteHeader() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="site-header">
      <div className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 no-underline">
          <span className="brand-mark" aria-hidden>
            <span className="brand-mark-core" />
          </span>
          <span className="min-w-0">
            <span className="block font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--ink)] transition group-hover:text-[var(--accent-ink)] sm:text-xl">
              DropDay
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              <Suspense fallback="Game releases">
                <SiteHeaderYear />
              </Suspense>
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--muted)] uppercase sm:inline-flex">
            <span className="live-dot" aria-hidden />
            Live calendar
          </span>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/conta"
                className="flex items-center gap-2 no-underline"
                title="Minha conta"
              >
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt=""
                    className="size-8 rounded-full border border-[color-mix(in_oklab,var(--accent)_35%,transparent)]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="grid size-8 place-items-center rounded-full bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-xs font-bold text-[var(--accent-ink)]">
                    {(user.name ?? user.email ?? "?").slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="hidden max-w-[9rem] truncate text-sm font-medium text-[var(--ink)] md:inline">
                  {user.name ?? user.email}
                </span>
              </Link>
              <Link href="/conta" className="hud-btn !px-3 !py-1.5 !text-xs no-underline">
                Conta
              </Link>
              <form action={logout}>
                <button type="submit" className="hud-btn !px-3 !py-1.5 !text-xs">
                  Sair
                </button>
              </form>
            </div>
          ) : (
            <Link href="/login" className="hud-btn !px-3 !py-1.5 !text-xs no-underline">
              Entrar
            </Link>
          )}
        </div>
      </div>
      <div className="header-scanline" aria-hidden />
    </header>
  );
}
