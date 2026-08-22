export type PlatformKey =
  | "pc"
  | "playstation"
  | "xbox"
  | "switch"
  | "switch2";

export type GameRelease = {
  id: number;
  name: string;
  slug: string | null;
  released: string;
  backgroundImage: string | null;
  platforms: PlatformKey[];
  metacritic: number | null;
  metacriticUser: number | null;
  metacriticUrl: string | null;
  storeLinks?: StoreLink[];
};

export type StoreLink = {
  id: number;
  name: string;
  url: string;
};

export const PLATFORM_META: Record<
  PlatformKey,
  {
    label: string;
    parentId: number | null;
    childIds: number[];
    color: string;
    short: string;
  }
> = {
  pc: {
    label: "PC",
    parentId: 1,
    childIds: [4],
    color: "#8b93a7",
    short: "PC",
  },
  playstation: {
    label: "PlayStation",
    parentId: 2,
    childIds: [187, 18, 16, 15, 27, 19, 17],
    color: "#2e6bff",
    short: "PS",
  },
  xbox: {
    label: "Xbox",
    parentId: 3,
    childIds: [1, 186, 14, 80],
    color: "#3ddc84",
    short: "XB",
  },
  switch: {
    label: "Switch",
    parentId: 7,
    childIds: [7],
    color: "#e60012",
    short: "NS",
  },
  switch2: {
    label: "Switch 2",
    // RAWG ainda não tem ID oficial do Switch 2
    parentId: null,
    childIds: [],
    color: "#ff5a6a",
    short: "NS2",
  },
};

export const ALL_PLATFORMS: PlatformKey[] = [
  "pc",
  "playstation",
  "xbox",
  "switch",
  "switch2",
];

export const CALENDAR_YEAR = 2026;
