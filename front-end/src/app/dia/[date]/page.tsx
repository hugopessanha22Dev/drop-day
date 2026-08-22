import { notFound } from "next/navigation";
import { DayReleases } from "@/components/DayReleases";
import { getMonthReleases } from "@/lib/releases";
import { parseDayParam, parsePlatformsParam, platformsToParam } from "@/lib/params";
import type { GameRelease } from "@/lib/types";

type Params = Promise<{ date: string }>;
type SearchParams = Promise<{ platforms?: string }>;

export default async function DayPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { date } = await params;
  const query = await searchParams;
  const parsed = parseDayParam(date);
  if (!parsed) notFound();

  const platforms = parsePlatformsParam(query.platforms);
  const backHref = `/?month=${parsed.month}&platforms=${encodeURIComponent(platformsToParam(platforms))}`;

  let games: GameRelease[] = [];
  let error: string | null = null;

  const apiKey = process.env.RAWG_API_KEY;
  if (!apiKey) {
    error =
      "RAWG_API_KEY não configurada. Adicione a chave em .env.local (veja .env.example).";
  } else {
    try {
      const result = await getMonthReleases({
        year: parsed.year,
        month: parsed.month,
        platforms,
        apiKey,
      });
      games = result.games.filter((g) => g.released.slice(0, 10) === parsed.iso);
    } catch (err) {
      error =
        err instanceof Error ? err.message : "Falha ao buscar lançamentos";
    }
  }

  return (
    <DayReleases
      date={parsed.iso}
      games={games}
      platforms={platforms}
      backHref={backHref}
      error={error}
    />
  );
}
