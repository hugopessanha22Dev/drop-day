import { ReleaseCalendar } from "@/components/ReleaseCalendar";
import { getGamesFromBackend } from "@/lib/backend-api";
import { getMonthReleases } from "@/lib/releases";
import { parsePlatformsParam } from "@/lib/params";
import {
  CALENDAR_YEAR,
  type GameRelease,
  type PlatformKey,
} from "@/lib/types";

type SearchParams = Promise<{
  month?: string;
  platforms?: string;
}>;

function parseMonth(value: string | undefined): number {
  const now = new Date();
  const fallback =
    now.getFullYear() === CALENDAR_YEAR ? now.getMonth() + 1 : 1;
  const month = Number(value ?? fallback);
  if (!Number.isInteger(month) || month < 1 || month > 12) return fallback;
  return month;
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const month = parseMonth(params.month);
  const platforms: PlatformKey[] = parsePlatformsParam(params.platforms);

  let games: GameRelease[] = [];
  let error: string | null = null;
  let updatedAt: string | null = null;

  const backendApiUrl = process.env.BACKEND_API_URL;
  const apiKey = process.env.RAWG_API_KEY;
  if (backendApiUrl) {
    try {
      const result = await getGamesFromBackend(backendApiUrl, CALENDAR_YEAR, month);
      games = result.games;
      updatedAt = result.updatedAt;
    } catch (err) {
      error = err instanceof Error ? err.message : "Falha ao buscar jogos na API Java";
    }
  } else if (!apiKey) {
    error =
      "RAWG_API_KEY não configurada. Adicione a chave em .env.local (veja .env.example).";
  } else {
    try {
      const result = await getMonthReleases({
        year: CALENDAR_YEAR,
        month,
        platforms,
        apiKey,
      });
      games = result.games;
      updatedAt = result.updatedAt;
    } catch (err) {
      error =
        err instanceof Error ? err.message : "Falha ao buscar lançamentos";
    }
  }

  return (
    <ReleaseCalendar
      month={month}
      platforms={platforms}
      games={games}
      error={error}
      updatedAt={updatedAt}
    />
  );
}
