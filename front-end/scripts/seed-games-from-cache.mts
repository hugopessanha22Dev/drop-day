import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { syncGamesToDatabase } from "../src/lib/sync-games";
import type { GameRelease } from "../src/lib/types";

function loadEnv() {
  for (const file of [".env", ".env.local"]) {
    const envPath = path.join(process.cwd(), file);
    if (!existsSync(envPath)) continue;
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

loadEnv();

async function main() {
  const cachePath = path.join(process.cwd(), ".data", "releases-cache.json");
  if (!existsSync(cachePath)) {
    console.error("Cache não encontrado. Rode npm run job:refresh antes.");
    process.exit(1);
  }

  const cache = JSON.parse(readFileSync(cachePath, "utf8")) as {
    months: Record<string, { games: GameRelease[] }>;
  };

  const byId = new Map<number, GameRelease>();
  for (const entry of Object.values(cache.months)) {
    for (const game of entry.games) {
      byId.set(game.id, game);
    }
  }

  const games = Array.from(byId.values());
  console.log(`[seed] sincronizando ${games.length} jogos…`);
  const count = await syncGamesToDatabase(games);
  console.log(`[seed] ok: ${count} upserts`);
}

void main();
