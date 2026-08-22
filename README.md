# DropDay

Calendário de lançamentos de jogos (foco 2026) — PC, PlayStation, Xbox, Switch e Switch 2.

## Docs para agentes e humanos

Tudo sobre arquitetura, specs e agentes está em **[docs/README.md](docs/README.md)**.

- Knowledge: `docs/knowledge/`
- Specs: `docs/specs/`
- Agents: `docs/agents/`
- Cursor skills: `.cursor/skills/`
- Graphify: `graphify-out/` + `.agents/skills/graphify/`

Também: [AGENTS.md](AGENTS.md)

## Setup rápido

```bash
npm install
npm run db:up
npx prisma db push
npx prisma generate
cp .env.example .env.local   # preencha as keys
npm run dev
```

### Graphify (já no projeto)

```bash
pip install graphifyy          # se ainda não tiver o CLI
graphify update .              # atualiza o knowledge graph
graphify query "BuyLinks"
```

## Scripts

| Script | Uso |
|--------|-----|
| `npm run dev` | App + job de refresh |
| `npm run job:refresh` | Refresh one-shot |
| `npm run db:up` | Postgres Docker |
| `npm run graphify:update` | Atualiza grafo AST |

## Stack

Next.js 16 · TypeScript · Tailwind · Auth.js (Google) · Prisma · PostgreSQL · RAWG · Metacritic scrape · afiliados Amazon/Shopee (Shopee aguardando aprovação).
