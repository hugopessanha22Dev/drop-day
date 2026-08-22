import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = Promise<{ id: string }>;

export async function GET(
  _request: Request,
  { params }: { params: Params },
) {
  const { id } = await params;
  const gameId = Number(id);
  if (!Number.isInteger(gameId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const session = await auth();
  const userId = session?.user?.id ?? null;

  const [comments, wishlist] = await Promise.all([
    prisma.gameComment.findMany({
      where: { gameId },
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        user: { select: { id: true, name: true, image: true } },
      },
    }),
    userId
      ? prisma.wishlistItem.findUnique({
          where: { userId_gameId: { userId, gameId } },
        })
      : Promise.resolve(null),
  ]);

  return NextResponse.json({
    isLoggedIn: Boolean(userId),
    currentUserId: userId,
    wishlisted: Boolean(wishlist),
    comments: comments.map((c) => ({
      id: c.id,
      body: c.body,
      createdAt: c.createdAt.toISOString(),
      user: c.user,
    })),
  });
}
