import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const router = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => router,
}));
vi.mock("@/components/PlatformFilters", () => ({
  PlatformFilters: () => null,
}));

import { ReleaseCalendar } from "./ReleaseCalendar";

describe("ReleaseCalendar", () => {
  it("shows the selected year and an empty-month message with the calendar", () => {
    const markup = renderToStaticMarkup(
      createElement(ReleaseCalendar, {
        year: 2027,
        month: 3,
        platforms: ["pc"],
        games: [],
        error: null,
      }),
    );

    expect(markup).toContain("Season 2027");
    expect(markup).toContain("Março de 2027");
    expect(markup).toContain("Nenhum lançamento neste mês");
    expect(markup).toContain('id="calendar-year"');
  });
});
