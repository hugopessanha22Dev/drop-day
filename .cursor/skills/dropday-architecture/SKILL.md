---
name: dropday-architecture
description: Orient on DropDay architecture, folders, routes, and data flow. Use when starting work on the game-release-calendar project, asking where code lives, or planning a feature.
---

# DropDay architecture

## First steps

1. Read `docs/knowledge/overview.md` and `docs/knowledge/architecture.md`
2. Query the graph: `graphify query "<topic>"` or `graphify explain "<symbol>"`
3. Follow conventions in `docs/knowledge/conventions.md`

## Key paths

- Releases pipeline: `src/lib/releases.ts` → `rawg.ts` / `sync-games.ts` / `releases-store.ts`
- Job: `src/jobs/refresh-releases.ts` + `src/instrumentation.ts`
- Game page: `src/app/jogo/[id]/page.tsx`
- Calendar UI: `src/components/ReleaseCalendar.tsx`, `CalendarGrid.tsx`
- Buy / affiliates: `BuyLinks.tsx`, `lib/affiliates.ts`, `lib/stores.ts`

## Do not

- Nest `<a>` inside day `Link` cells
- Overwrite enriched Metacritic with RAWG nulls
