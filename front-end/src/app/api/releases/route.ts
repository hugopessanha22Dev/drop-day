import { NextRequest, NextResponse } from "next/server";
import { getMonthReleases } from "@/lib/releases";
import {
  defaultCalendarMonth,
  parsePlatformsParam,
  parseYearParam,
} from "@/lib/params";
import { SUPPORTED_YEARS } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const year = parseYearParam(searchParams.get("year"));
  if (year === null) {
    return NextResponse.json(
      { error: `Ano inválido. Anos válidos: ${SUPPORTED_YEARS.join(", ")}.` },
      { status: 400 },
    );
  }

  const defaultMonth = defaultCalendarMonth(year);
  const month = Number(searchParams.get("month") ?? defaultMonth);
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return NextResponse.json(
      { error: "Mês inválido. Informe um mês entre 1 e 12." },
      { status: 400 },
    );
  }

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

  const platforms = parsePlatformsParam(searchParams.get("platforms"));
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
