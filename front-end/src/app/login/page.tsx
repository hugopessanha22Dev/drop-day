import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { loginWithGoogle } from "@/lib/auth-actions";

export const metadata = {
  title: "Entrar",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (session?.user) redirect("/");

  const params = await searchParams;
  const googleConfigured = Boolean(
    process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
  );

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16 sm:px-6">
      <div className="hud-panel animate-rise p-6 sm:p-8">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
          Player login
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink)]">
          Entrar no DropDay
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          Use sua conta Google para salvar seu perfil e acompanhar os
          lançamentos.
        </p>

        {params.error && (
          <div className="mt-4 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-100">
            Falha no login ({params.error}). Tente novamente.
          </div>
        )}

        {!googleConfigured && (
          <div className="mt-4 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-sm text-amber-50">
            Configure <code className="text-[var(--accent-ink)]">AUTH_GOOGLE_ID</code> e{" "}
            <code className="text-[var(--accent-ink)]">AUTH_GOOGLE_SECRET</code> no{" "}
            <code className="text-[var(--accent-ink)]">.env.local</code> para
            habilitar o login com Google.
          </div>
        )}

        <form action={loginWithGoogle} className="mt-6">
          <button
            type="submit"
            disabled={!googleConfigured}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-[color-mix(in_oklab,var(--ink)_14%,transparent)] bg-white px-4 py-3 text-sm font-semibold text-[#1f1f1f] transition hover:bg-[#f3f3f3] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <GoogleIcon />
            Continuar com Google
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          <Link href="/" className="text-[var(--accent-ink)] no-underline hover:underline">
            ← Voltar ao calendário
          </Link>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16.1 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.3 4.1-4.1 5.5l.1.1 6.2 5.2C39.2 37.3 44 32.5 44 24c0-1.3-.1-2.7-.4-3.5z"
      />
    </svg>
  );
}
