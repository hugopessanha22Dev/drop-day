# AGENTS.md — DropDay

Instructions for AI coding agents working in this repository.

## Project

**DropDay** — calendário de lançamentos de jogos (Next.js 16 + Prisma/Postgres + RAWG).

Full documentation index: [docs/README.md](docs/README.md)

## Mandatory orientation

1. Knowledge graph: `graphify-out/` — use `graphify query`, `graphify path`, `graphify explain` before broad codebase search (see `.cursor/rules/graphify.mdc`).
2. Product knowledge: `docs/knowledge/`
3. Specs: `docs/specs/`
4. Agent personas: `docs/agents/`
5. Cursor skills: `.cursor/skills/dropday-*` and `.agents/skills/graphify/`

## After code changes

```bash
graphify update .
```

## Current blockers (human)

- Shopee Affiliate program approval pending
- Amazon Associates tag may still need to be set in `.env.local`

## Do not

- Commit secrets from `.env.local`
- Create git commits unless the user asks
- Break Metacritic sync invariants (see `docs/knowledge/conventions.md`)
