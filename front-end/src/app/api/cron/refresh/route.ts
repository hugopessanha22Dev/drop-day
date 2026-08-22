import { NextRequest, NextResponse } from "next/server";
import { runRefreshJob, startRefreshJob } from "@/jobs/refresh-releases";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function checkSecret(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return process.env.NODE_ENV !== "production";
  const header = request.headers.get("authorization");
  return header === `Bearer ${secret}`;
}

/** GET — executa uma atualização incremental acionada pela Vercel Cron */
export async function GET(request: NextRequest) {
  if (!checkSecret(request)) return unauthorized();
  startRefreshJob();
  const result = await runRefreshJob();
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}

/** POST — dispara refresh agora (?bootstrap=1 para o ano inteiro) */
export async function POST(request: NextRequest) {
  if (!checkSecret(request)) return unauthorized();
  startRefreshJob();
  const bootstrap = request.nextUrl.searchParams.get("bootstrap") === "1";
  const result = await runRefreshJob({ bootstrap });
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
