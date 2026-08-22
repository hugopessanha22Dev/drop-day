import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { BuyLinks } from "@/components/BuyLinks";
import { GamePageActions } from "@/components/GamePageActions";
import { MetacriticScoreCard } from "@/components/MetacriticBadge";
import { ReleaseStatusBadge } from "@/components/ReleaseStatusBadge";
import { formatReleaseDate } from "@/lib/calendar";
import { metacriticGameUrl } from "@/lib/metacritic";
import { prisma } from "@/lib/prisma";
import { parseStoreLinks } from "@/lib/stores";
import {
  ensureGameMetacriticScores,
  ensureGameStoreLinks,
} from "@/lib/sync-games";
import {
  ALL_PLATFORMS,
  PLATFORM_META,
  type GameRelease,
  type PlatformKey,
  type StoreLink,
} from "@/lib/types";

type Params = Promise<{ id: string }>;

function toRelease(
  game: {
    id: number;
    name: string;
    slug: string | null;
    released: Date | null;
    backgroundImage: string | null;
    platforms: string[];
    metacritic: number | null;
    metacriticUser: number | null;
    metacriticUrl: string | null;
  },
  storeLinks: StoreLink[],
): GameRelease {
  return {
    id: game.id,
    name: game.name,
    slug: game.slug,
    released: game.released
      ? game.released.toISOString().slice(0, 10)
      : "",
    backgroundImage: game.backgroundImage,
    platforms: game.platforms.filter((p): p is PlatformKey =>
      ALL_PLATFORMS.includes(p as PlatformKey),
    ),
    metacritic: game.metacritic,
    metacriticUser: game.metacriticUser,
    metacriticUrl: game.metacriticUrl,
    storeLinks,
  };
}

export default async function GamePage({ params }: { params: Params }) {
  const { id } = await params;
  const gameId = Number(id);
  if (!Number.isInteger(gameId)) notFound();

  const game = await prisma.game.findUnique({ where: { id: gameId } });
  if (!game) notFound();

  const [scores, storeLinks] = await Promise.all([
    ensureGameMetacriticScores(gameId),
    ensureGameStoreLinks(gameId),
  ]);
  if (scores) {
    game.metacritic = scores.metacritic;
    game.metacriticUser = scores.metacriticUser;
    game.metacriticUrl = scores.metacriticUrl;
  }

  const session = await auth();
  const userId = session?.user?.id ?? null;

  const [comments, wishlist] = await Promise.all([
    prisma.gameComment.findMany({
      where: { gameId },
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { user: { select: { id: true, name: true, image: true } } },
    }),
    userId
      ? prisma.wishlistItem.findUnique({
          where: { userId_gameId: { userId, gameId } },
        })
      : Promise.resolve(null),
  ]);

  const links = storeLinks.length
    ? storeLinks
    : parseStoreLinks(game.storeLinks);
  const release = toRelease(game, links);

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex text-sm text-[var(--muted)] no-underline hover:text-[var(--accent-ink)]"
      >
        ← Voltar ao calendário
      </Link>

      <div className="hud-panel overflow-hidden p-0 animate-rise">
        <div className="relative aspect-[21/9] w-full bg-[var(--ink-soft)]">
          {game.backgroundImage ? (
            <Image
              src={game.backgroundImage}
              alt={`Capa de ${game.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              unoptimized
              priority
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-solid)] via-[color-mix(in_oklab,var(--surface-solid)_40%,transparent)] to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-8">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {game.name}
            </h1>
            {game.released && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <p className="text-sm text-white/75">
                  Lançamento ·{" "}
                  {formatReleaseDate(game.released.toISOString().slice(0, 10))}
                </p>
                <ReleaseStatusBadge
                  released={game.released.toISOString().slice(0, 10)}
                />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-8">
          {(game.metacritic != null ||
            game.metacriticUser != null ||
            game.metacriticUrl ||
            game.slug) && (
            <MetacriticScoreCard
              critic={game.metacritic}
              user={game.metacriticUser}
              url={
                game.metacriticUrl ??
                (game.slug ? metacriticGameUrl(game.slug) : null)
              }
              size="lg"
            />
          )}

          <BuyLinks
            links={links}
            gameName={game.name}
            platforms={release.platforms}
          />

          <div className="flex flex-wrap gap-2">
            {release.platforms.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  background: `color-mix(in oklab, ${PLATFORM_META[p].color} 20%, transparent)`,
                }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: PLATFORM_META[p].color }}
                />
                {PLATFORM_META[p].label}
              </span>
            ))}
          </div>

          <GamePageActions
            game={release}
            isLoggedIn={Boolean(userId)}
            currentUserId={userId}
            initiallyWishlisted={Boolean(wishlist)}
            initialComments={comments.map((c) => ({
              id: c.id,
              body: c.body,
              createdAt: c.createdAt.toISOString(),
              user: c.user,
            }))}
            initialNote={wishlist?.note ?? ""}
          />
        </div>
      </div>
    </div>
  );
}
