import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({
  pathname: "/",
  search: "",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

import { SiteHeaderYear } from "./SiteHeaderYear";

describe("SiteHeaderYear", () => {
  it("shows the selected query year", () => {
    navigation.pathname = "/";
    navigation.search = "year=2027";

    expect(
      renderToStaticMarkup(createElement(SiteHeaderYear)),
    ).toContain("Game releases · 2027");
  });

  it("uses the year from a day route", () => {
    navigation.pathname = "/dia/2027-03-15";
    navigation.search = "";

    expect(
      renderToStaticMarkup(createElement(SiteHeaderYear)),
    ).toContain("Game releases · 2027");
  });
});
