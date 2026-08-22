"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { GameRelease, PlatformKey } from "@/lib/types";
import { ALL_PLATFORMS } from "@/lib/types";

async function requireUserId() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) throw new Error("Faça login para continuar");
  return userId;
}

function clean(value: FormDataEntryValue | null, max = 200): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

export async function updateProfile(formData: FormData) {
  const userId = await requireUserId();

  await prisma.user.update({
    where: { id: userId },
    data: {
      name: clean(formData.get("name"), 80),
      bio: clean(formData.get("bio"), 500),
      twitterUrl: clean(formData.get("twitterUrl"), 200),
      instagramUrl: clean(formData.get("instagramUrl"), 200),
      discordTag: clean(formData.get("discordTag"), 80),
      twitchUrl: clean(formData.get("twitchUrl"), 200),
      youtubeUrl: clean(formData.get("youtubeUrl"), 200),
      steamUrl: clean(formData.get("steamUrl"), 200),
      gamertagPc: clean(formData.get("gamertagPc"), 80),
      gamertagPlaystation: clean(formData.get("gamertagPlaystation"), 80),
      gamertagXbox: clean(formData.get("gamertagXbox"), 80),
      gamertagSwitch: clean(formData.get("gamertagSwitch"), 80),
      gamertagSwitch2: clean(formData.get("gamertagSwitch2"), 80),
    },
  });

  revalidatePath("/conta");
  revalidatePath("/");
}

export async function ensureGameInDatabase(game: GameRelease) {
  const platforms = game.platforms.filter((p): p is PlatformKey =>
    ALL_PLATFORMS.includes(p),
  );
  const released = game.released
    ? new Date(`${game.released.slice(0, 10)}T00:00:00.000Z`)
    : null;

  await prisma.game.upsert({
    where: { id: game.id },
    create: {
      id: game.id,
      slug: game.slug,
      name: game.name,
      released,
      backgroundImage: game.backgroundImage,
      platforms,
      metacritic: game.metacritic,
      metacriticUser: game.metacriticUser,
      metacriticUrl: game.metacriticUrl,
      rawgUpdatedAt: new Date(),
    },
    update: {
      slug: game.slug ?? undefined,
      name: game.name,
      released,
      backgroundImage: game.backgroundImage,
      platforms,
      ...(game.metacritic != null ? { metacritic: game.metacritic } : {}),
      ...(game.metacriticUser != null
        ? { metacriticUser: game.metacriticUser }
        : {}),
      ...(game.metacriticUrl ? { metacriticUrl: game.metacriticUrl } : {}),
      rawgUpdatedAt: new Date(),
    },
  });
}

export async function toggleWishlist(game: GameRelease, note?: string) {
  const userId = await requireUserId();
  await ensureGameInDatabase(game);

  const existing = await prisma.wishlistItem.findUnique({
    where: { userId_gameId: { userId, gameId: game.id } },
  });

  if (existing) {
    await prisma.wishlistItem.delete({ where: { id: existing.id } });
    revalidatePath("/conta");
    revalidatePath(`/jogo/${game.id}`);
    return { wishlisted: false };
  }

  await prisma.wishlistItem.create({
    data: {
      userId,
      gameId: game.id,
      note: note?.trim() ? note.trim().slice(0, 500) : null,
    },
  });
  revalidatePath("/conta");
  revalidatePath(`/jogo/${game.id}`);
  return { wishlisted: true };
}

export async function removeFromWishlist(gameId: number) {
  const userId = await requireUserId();
  await prisma.wishlistItem.deleteMany({ where: { userId, gameId } });
  revalidatePath("/conta");
  revalidatePath(`/jogo/${gameId}`);
}

export async function updateWishlistNote(gameId: number, note: string) {
  const userId = await requireUserId();
  await prisma.wishlistItem.update({
    where: { userId_gameId: { userId, gameId } },
    data: { note: note.trim() ? note.trim().slice(0, 500) : null },
  });
  revalidatePath("/conta");
}

export async function addGameComment(game: GameRelease, body: string) {
  const userId = await requireUserId();
  const text = body.trim();
  if (text.length < 2) throw new Error("Comentário muito curto");
  if (text.length > 1000) throw new Error("Comentário muito longo");

  await ensureGameInDatabase(game);
  await prisma.gameComment.create({
    data: { userId, gameId: game.id, body: text },
  });
  revalidatePath("/conta");
  revalidatePath(`/jogo/${game.id}`);
}

export async function deleteGameComment(commentId: string) {
  const userId = await requireUserId();
  const comment = await prisma.gameComment.findUnique({
    where: { id: commentId },
  });
  if (!comment || comment.userId !== userId) {
    throw new Error("Comentário não encontrado");
  }
  await prisma.gameComment.delete({ where: { id: commentId } });
  revalidatePath("/conta");
  revalidatePath(`/jogo/${comment.gameId}`);
}

export async function isGameWishlisted(gameId: number): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id) return false;
  const item = await prisma.wishlistItem.findUnique({
    where: {
      userId_gameId: { userId: session.user.id, gameId },
    },
  });
  return Boolean(item);
}

export async function getGameComments(gameId: number) {
  return prisma.gameComment.findMany({
    where: { gameId },
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, name: true, image: true } },
    },
    take: 50,
  });
}
