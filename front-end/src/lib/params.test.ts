import { describe, expect, it } from "vitest";
import {
  calendarHref,
  defaultCalendarMonth,
  dayHref,
  parseDayParam,
  parseYearParam,
} from "./params";
import { getDefaultYear } from "./types";

describe("parseYearParam", () => {
  it("accepts supported years", () => {
    expect(parseYearParam("2027")).toBe(2027);
  });

  it("uses the default year when omitted", () => {
    expect(parseYearParam(null)).toBe(getDefaultYear());
  });

  it("rejects unsupported and malformed years", () => {
    expect(parseYearParam("2028")).toBeNull();
    expect(parseYearParam("not-a-year")).toBeNull();
  });
});

describe("parseDayParam", () => {
  it("accepts valid dates in supported years", () => {
    expect(parseDayParam("2027-03-15")).toEqual({
      year: 2027,
      month: 3,
      day: 15,
      iso: "2027-03-15",
    });
  });

  describe("calendar navigation parameters", () => {
    it("preserves the selected year and platforms in calendar links", () => {
      expect(calendarHref(2027, 3, ["pc", "xbox"])).toBe(
        "/?year=2027&month=3&platforms=pc%2Cxbox",
      );
      expect(dayHref("2027-03-15", 2027, ["pc", "xbox"])).toBe(
        "/dia/2027-03-15?year=2027&platforms=pc%2Cxbox",
      );
    });

    it("keeps 2027 selected across every month link", () => {
      for (let month = 1; month <= 12; month += 1) {
        expect(new URL(calendarHref(2027, month, ["pc"]), "http://localhost").searchParams.get("year"))
          .toBe("2027");
      }
    });

    it("starts a different year at January and the current year at the current month", () => {
      const now = new Date(2026, 9, 15);
      expect(defaultCalendarMonth(2027, now)).toBe(1);
      expect(defaultCalendarMonth(2026, now)).toBe(10);
    });
  });

  it("rejects unsupported years and invalid calendar dates", () => {
    expect(parseDayParam("2028-01-10")).toBeNull();
    expect(parseDayParam("2027-02-30")).toBeNull();
  });
});
