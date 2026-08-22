---
name: dropday-feature
description: Checklist for implementing new DropDay product features end-to-end. Use when the user asks to add a feature, screen, or user-facing capability.
---

# DropDay feature checklist

Follow `docs/agents/feature-dev.md`.

## Steps

1. Orient: `docs/knowledge/overview.md` + `graphify query`
2. Write/adjust a short note in `docs/specs/` if scope is non-trivial
3. Schema? → Prisma + `db push`/`migrate` + regenerate client (stop Next on Windows first)
4. Domain logic in `src/lib/` before wiring UI
5. UI: preserve HUD look; PT-BR copy
6. Wire page/modal; avoid nested links in calendar
7. Update `docs/specs/mvp.md` or `roadmap.md`
8. `graphify update .`

## Skill routing

- Data pipeline → also load `dropday-sync`
- Affiliates → also load `dropday-affiliates`
