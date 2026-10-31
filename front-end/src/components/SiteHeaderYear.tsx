"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { getDefaultYear, isSupportedYear } from "@/lib/types";

export function SiteHeaderYear() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const dayMatch = /^\/dia\/(\d{4})-\d{2}-\d{2}$/.exec(pathname);
  const requestedYear = dayMatch
    ? Number(dayMatch[1])
    : Number(searchParams.get("year") ?? getDefaultYear());
  const year = isSupportedYear(requestedYear)
    ? requestedYear
    : getDefaultYear();

  return <>Game releases · {year}</>;
}
