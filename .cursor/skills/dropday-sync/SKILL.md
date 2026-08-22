---
name: dropday-sync
description: Work on DropDay RAWG sync, Metacritic enrichment, store links, and refresh jobs. Use when changing sync-games, metacritic, stores, rawg, or refresh-releases.
---

# DropDay data sync

## Read

- `docs/agents/data-sync.md`
- `docs/knowledge/integrations.md`
- `docs/knowledge/data-model.md`

## Invariants

1. Sync update must not set `metacritic` / `metacriticUser` to null
2. Metacritic parser: global-score wrapper first — never Math.max of all page titles
3. `storeLinks` null = unchecked; `[]` = checked empty
4. Slug fixes → `src/lib/metacritic-slugs.ts`
5. Platform fixes → `src/lib/platform-overrides.ts`

## After changes

```bash
graphify update .
npm run job:refresh   # optional smoke
```

## Verify scores

Known good samples when Metacritic has reviews: denshattack (~88/8.9), splatoon-raiders (~81/9.1).
