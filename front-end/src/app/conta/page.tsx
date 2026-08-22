import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ProfileForm } from "@/components/ProfileForm";
import { WishlistPanel } from "@/components/WishlistPanel";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Minha conta",
};

type SearchParams = Promise<{ tab?: string }>;

export default async function ContaPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/conta");
  }

  const params = await searchParams;
  const tab = params.tab === "wishlist" || params.tab === "comments" ? params.tab : "perfil";

  const [user, wishlist, comments] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: session.user.id } }),
    prisma.wishlistItem.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: { game: true },
    }),
    prisma.gameComment.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 30,
      include: { game: { select: { id: true, name: true } } },
    }),
  ]);

  const tabs = [
    { id: "perfil", label: "Perfil" },
    { id: "wishlist", label: `Wishlist (${wishlist.length})` },
    { id: "comments", label: `Comentários (${comments.length})` },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 animate-rise">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
          Player area
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--ink)]">
          Minha conta
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Edite perfil, gamertags, lista de desejos e seus comentários.
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-2 animate-rise-delay">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={`/conta?tab=${t.id}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold no-underline transition ${
              tab === t.id
                ? "border-[color-mix(in_oklab,var(--accent)_50%,transparent)] bg-[color-mix(in_oklab,var(--accent)_16%,transparent)] text-[var(--accent-ink)]"
                : "border-[color-mix(in_oklab,var(--ink)_12%,transparent)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <div className="hud-panel p-5 sm:p-6 animate-rise-delay-2">
        {tab === "perfil" && (
          <ProfileForm
            profile={{
              name: user.name,
              bio: user.bio,
              twitterUrl: user.twitterUrl,
              instagramUrl: user.instagramUrl,
              discordTag: user.discordTag,
              twitchUrl: user.twitchUrl,
              youtubeUrl: user.youtubeUrl,
              steamUrl: user.steamUrl,
              gamertagPc: user.gamertagPc,
              gamertagPlaystation: user.gamertagPlaystation,
              gamertagXbox: user.gamertagXbox,
              gamertagSwitch: user.gamertagSwitch,
              gamertagSwitch2: user.gamertagSwitch2,
            }}
          />
        )}

        {tab === "wishlist" && <WishlistPanel items={wishlist} />}

        {tab === "comments" && (
          <div>
            {comments.length === 0 ? (
              <p className="py-8 text-center text-sm text-[var(--muted)]">
                Você ainda não comentou em nenhum jogo.
              </p>
            ) : (
              <ul className="space-y-3">
                {comments.map((c) => (
                  <li
                    key={c.id}
                    className="rounded-xl border border-[color-mix(in_oklab,var(--ink)_8%,transparent)] p-4"
                  >
                    <Link
                      href={`/jogo/${c.game.id}`}
                      className="font-semibold text-[var(--accent-ink)] no-underline hover:underline"
                    >
                      {c.game.name}
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[var(--ink)]">
                      {c.body}
                    </p>
                    <time className="mt-2 block text-[11px] text-[var(--muted)]">
                      {c.createdAt.toLocaleString("pt-BR")}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
