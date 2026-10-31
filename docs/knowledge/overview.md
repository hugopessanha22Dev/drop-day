# DropDay — overview

## Produto

**DropDay** é um calendário de lançamentos de jogos para PC, PlayStation, Xbox, Switch e Switch 2. O calendário suporta **2026 e 2027**, com seleção de ano na página inicial.

Usuários podem:

- Selecionar o ano, filtrar por plataforma e navegar pelos meses
- Abrir o dia (`/dia/[date]`) e o detalhe do jogo (`/jogo/[id]`)
- Ver Metascore / User Score (estilo Metacritic)
- Ver links de compra (RAWG + afiliados Amazon/Shopee quando configurados)
- Login Google → perfil, wishlist e comentários

## Stack

| Camada | Tecnologia |
|--------|------------|
| App | Next.js 16 (App Router) + TypeScript + Tailwind 4 |
| Auth | Auth.js v5 (Google) + Prisma Adapter |
| DB | PostgreSQL (Docker Compose) + Prisma |
| Dados de jogos | RAWG API |
| Notas | Scrape Metacritic (global score) + RAWG metacritic |
| Jobs | `instrumentation.ts` + `src/jobs/refresh-releases.ts` (5 min) |
| Cache arquivo | `.data/releases-cache.json` |

## Mapa de rotas

| Rota | Função |
|------|--------|
| `/` | Calendário mensal |
| `/dia/[date]` | Lista do dia + modal de detalhe |
| `/jogo/[id]` | Página do jogo |
| `/login` | Login Google |
| `/conta` | Perfil, redes, gamertags, wishlist |
| `/api/releases` | API de releases do mês |
| `/api/cron/refresh` | Trigger manual/cron do refresh |
| `/api/auth/[...nextauth]` | Auth.js |
| `/api/games/[id]/engagement` | Engajamento (wishlist/comments helpers) |

## Pastas importantes

```
src/app/           # rotas App Router
src/components/    # UI (calendário, badges, buy links, conta)
src/lib/           # domínio: rawg, sync, metacritic, stores, affiliates
src/jobs/          # refresh periódico
prisma/            # schema + migrations
docs/              # knowledge, specs, agents (este conjunto)
.cursor/skills/    # skills DropDay
.agents/skills/    # graphify + skills agents
graphify-out/      # knowledge graph gerado
```

## Env essenciais

Ver `.env.example`. Principais: `RAWG_API_KEY`, `DATABASE_URL`, `AUTH_*`, afiliados `NEXT_PUBLIC_AMAZON_*` / `NEXT_PUBLIC_SHOPEE_*`.

## Status afiliados

- **Amazon:** pronto (precisa do tag no `.env.local`)
- **Shopee:** código pronto; **aguardando aprovação** do programa de afiliados
