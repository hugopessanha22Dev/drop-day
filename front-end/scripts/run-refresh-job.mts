import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import {
  REFRESH_INTERVAL_MS,
  runRefreshJob,
  stopRefreshJob,
} from "../src/jobs/refresh-releases";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  const text = readFileSync(envPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const once = process.argv.includes("--once");
const bootstrap = process.argv.includes("--bootstrap") || once;

async function main() {
  if (!process.env.RAWG_API_KEY) {
    console.error("RAWG_API_KEY ausente (.env.local)");
    process.exit(1);
  }

  console.log(
    once
      ? "[job] rodando refresh único…"
      : `[job] watch a cada ${REFRESH_INTERVAL_MS / 60000} min — Ctrl+C para parar`,
  );

  const first = await runRefreshJob({ bootstrap });
  if (!first.ok) {
    console.error("[job] falhou:", first.error);
    if (once) process.exit(1);
  } else {
    console.log("[job] ok:", first.months, first.gameCounts);
  }

  if (once) {
    stopRefreshJob();
    return;
  }

  setInterval(() => {
    void runRefreshJob({ bootstrap: false }).then((result) => {
      if (!result.ok) console.error("[job] falhou:", result.error);
      else console.log("[job] ok:", result.months, result.gameCounts);
    });
  }, REFRESH_INTERVAL_MS);
}

void main();
