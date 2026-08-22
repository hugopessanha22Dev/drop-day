import { NextRequest, NextResponse } from "next/server";
import { getMonthReleases } from "@/lib/releases";
import {
  ALL_PLATFORMS,
  CALENDAR_YEAR,
  type PlatformKey,
} from "@/lib/types";

function parsePlatforms(value: string | null): PlatformKey[] {
  if (!value) return [...ALL_PLATFORMS];
  const parts = value.split(",").map((p) => p.trim().toLowerCase());
  const valid = parts.filter((p): p is PlatformKey =>
    ALL_PLATFORMS.includes(p as PlatformKey),
  );
  return valid.length > 0 ? valid : [...ALL_PLATFORMS];
}

export async function GET(request: NextRequest) {
  const apiKey = process.env.RAWG_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "RAWG_API_KEY não configurada. Adicione a chave em .env.local (veja .env.example).",
      },
      { status: 500 },
    );
  }

  const { searchParams } = request.nextUrl;
  const year = Number(searchParams.get("year") ?? CALENDAR_YEAR);
  const month = Number(searchParams.get("month") ?? new Date().getMonth() + 1);
  const platforms = parsePlatforms(searchParams.get("platforms"));

  if (
    !Number.isInteger(year) ||
    year !== CALENDAR_YEAR ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    return NextResponse.json(
      { error: `Ano deve ser ${CALENDAR_YEAR} e mês entre 1 e 12.` },
      { status: 400 },
    );
  }

  try {
    const result = await getMonthReleases({
      year,
      month,
      platforms,
      apiKey,
    });
    return NextResponse.json({
      year,
      month,
      platforms,
      games: result.games,
      fromCache: result.fromCache,
      updatedAt: result.updatedAt,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Falha ao buscar lançamentos";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
