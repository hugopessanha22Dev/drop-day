import { beforeEach, describe, expect, it, vi } from "vitest";

const dependencies = vi.hoisted(() => ({
  fetchAllMonthReleases: vi.fn(),
  writeMonthToCache: vi.fn(),
  syncGamesToDatabase: vi.fn(),
  enrichMetacriticScores: vi.fn(),
  enrichStoreLinks: vi.fn(),
}));

vi.mock("@/lib/releases-store", () => ({
  writeMonthToCache: dependencies.writeMonthToCache,
}));
vi.mock("@/lib/rawg", () => ({
  fetchAllMonthReleases: dependencies.fetchAllMonthReleases,
}));
vi.mock("@/lib/sync-games", () => ({
  enrichMetacriticScores: dependencies.enrichMetacriticScores,
  enrichStoreLinks: dependencies.enrichStoreLinks,
  syncGamesToDatabase: dependencies.syncGamesToDatabase,
}));

import { monthsForTick, refreshReleaseMonths } from "./refresh-releases";

describe("release refresh schedule", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    dependencies.fetchAllMonthReleases.mockResolvedValue([]);
    dependencies.writeMonthToCache.mockResolvedValue(undefined);
    dependencies.syncGamesToDatabase.mockResolvedValue(0);
    dependencies.enrichMetacriticScores.mockResolvedValue(0);
    dependencies.enrichStoreLinks.mockResolvedValue(0);
  });

  it("bootstraps both years with the current year and month first", () => {
    const months = monthsForTick(1, true, new Date(2026, 9, 15));

    expect(months).toHaveLength(24);
    expect(months.slice(0, 3)).toEqual([
      { year: 2026, month: 10 },
      { year: 2026, month: 11 },
      { year: 2026, month: 1 },
    ]);
    expect(months).toContainEqual({ year: 2027, month: 1 });
    expect(new Set(months.map(({ year, month }) => `${year}-${month}`)).size).toBe(24);
  });

  it("rotates refreshes across both years while prioritizing the current month", () => {
    expect(monthsForTick(1, false, new Date(2026, 9, 15))).toEqual([
      { year: 2026, month: 10 },
      { year: 2026, month: 11 },
      { year: 2026, month: 1 },
      { year: 2027, month: 1 },
      { year: 2027, month: 2 },
    ]);
  });

  it("fetches and stores 2027 months under the 2027 cache key", async () => {
    await refreshReleaseMonths([{ year: 2027, month: 3 }], "rawg-key");

    expect(dependencies.fetchAllMonthReleases).toHaveBeenCalledWith({
      year: 2027,
      month: 3,
      apiKey: "rawg-key",
    });
    expect(dependencies.writeMonthToCache).toHaveBeenCalledWith(2027, 3, []);
  });
});
