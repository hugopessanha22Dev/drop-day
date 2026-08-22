import { PrismaClient } from "@prisma/client";
import { fetchMetacriticScores } from "../src/lib/metacritic";
import { enrichMetacriticScores } from "../src/lib/sync-games";

const prisma = new PrismaClient();

console.log("gta", await fetchMetacriticScores("grand-theft-auto-v", 92));

// Reset bad scrape values then re-enrich a few
await prisma.game.updateMany({
  data: { metacriticUser: null },
});

const n = await enrichMetacriticScores({ limit: 6 });
console.log("enriched", n);

const rows = await prisma.game.findMany({
  where: { metacriticUser: { not: null } },
  take: 8,
  select: {
    name: true,
    slug: true,
    metacritic: true,
    metacriticUser: true,
    metacriticUrl: true,
  },
});
console.log(rows);
await prisma.$disconnect();
