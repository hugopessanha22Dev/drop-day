import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const getMonthReleasesMock = vi.hoisted(() => vi.fn());

vi.mock("@/lib/releases", () => ({
  getMonthReleases: getMonthReleasesMock,
}));

import { GET } from "./route";

describe("GET /api/releases", () => {
  beforeEach(() => {
    vi.stubEnv("RAWG_API_KEY", "test-key");
    getMonthReleasesMock.mockResolvedValue({
      games: [],
      fromCache: false,
      updatedAt: null,
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("requests a supported year and month", async () => {
    const request = new NextRequest(
      "http://localhost/api/releases?year=2027&month=3",
    );

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(getMonthReleasesMock).toHaveBeenCalledWith(
      expect.objectContaining({ year: 2027, month: 3, apiKey: "test-key" }),
    );
  });

  it("returns 400 for an unsupported year before checking API credentials", async () => {
    vi.stubEnv("RAWG_API_KEY", "");
    const request = new NextRequest(
      "http://localhost/api/releases?year=2030&month=3",
    );

    const response = await GET(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "Ano inválido. Anos válidos: 2026, 2027.",
    });
    expect(getMonthReleasesMock).not.toHaveBeenCalled();
  });
});
