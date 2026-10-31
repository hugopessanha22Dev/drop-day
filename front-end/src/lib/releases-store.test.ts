import { beforeEach, describe, expect, it, vi } from "vitest";

const fileSystem = vi.hoisted(() => {
  let contents: string | null = null;
  return {
    get contents() {
      return contents;
    },
    set contents(value: string | null) {
      contents = value;
    },
    readFile: vi.fn(async () => {
      if (contents === null) throw new Error("Cache file does not exist");
      return contents;
    }),
    writeFile: vi.fn(async (_path: string, value: string) => {
      contents = value;
    }),
    mkdir: vi.fn(async () => undefined),
  };
});

vi.mock("node:fs/promises", () => ({
  mkdir: fileSystem.mkdir,
  readFile: fileSystem.readFile,
  writeFile: fileSystem.writeFile,
}));

import {
  readReleasesCache,
  writeMonthToCache,
} from "./releases-store";

describe("releases cache", () => {
  beforeEach(() => {
    fileSystem.contents = null;
    fileSystem.readFile.mockClear();
    fileSystem.writeFile.mockClear();
    fileSystem.mkdir.mockClear();
  });

  it("converts the legacy single-year cache when read", async () => {
    const legacyEntry = {
      updatedAt: "2026-03-01T00:00:00.000Z",
      games: [],
    };
    fileSystem.contents = JSON.stringify({
      year: 2026,
      updatedAt: legacyEntry.updatedAt,
      months: { "3": legacyEntry },
    });

    await expect(readReleasesCache()).resolves.toEqual({
      years: {
        2026: {
          updatedAt: legacyEntry.updatedAt,
          months: { "3": legacyEntry },
        },
      },
    });
  });

  it("preserves 2026 data when writing a 2027 month", async () => {
    const legacyEntry = {
      updatedAt: "2026-03-01T00:00:00.000Z",
      games: [],
    };
    fileSystem.contents = JSON.stringify({
      year: 2026,
      updatedAt: legacyEntry.updatedAt,
      months: { "3": legacyEntry },
    });

    const cache = await writeMonthToCache(2027, 3, []);
    const saved = JSON.parse(fileSystem.contents ?? "null") as typeof cache;

    expect(saved.years[2026]?.months["3"]).toEqual(legacyEntry);
    expect(saved.years[2027]?.months["3"]?.games).toEqual([]);
    expect(cache.years[2026]).toEqual(saved.years[2026]);
  });
});
