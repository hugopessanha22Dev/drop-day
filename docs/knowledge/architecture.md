# Arquitetura

## Monorepo

O repositorio e dividido em dois modulos executaveis:

- `front-end/`: aplicacao Next.js 16 com React, TypeScript, Prisma, autenticacao e integracoes RAWG/Metacritic.
- `back-end/`: API REST Spring Boot 3 em Java 21, com Spring Data JPA, PostgreSQL, Actuator e OpenAPI.

Docker Compose permanece na raiz e sobe somente o PostgreSQL compartilhado. Cada modulo possui seu proprio ciclo de execucao e dependencias.

## Responsabilidades

O front-end preserva as rotas Next existentes e pode consumir a API Java por URL configuravel. O back-end comeca pela leitura do modelo `Game`, usando Hibernate `ddl-auto: validate`; migrations continuam sob responsabilidade do Prisma durante a migracao.

## Contrato da API Java

- Base: `/api`
- Jogos: `GET /api/games` e `GET /api/games/{id}`
- Documentacao: `/swagger-ui.html` e `/v3/api-docs`
- Health: `/actuator/health`

Filtros de data exigem `from` e `to` juntos, em ISO-8601 (`YYYY-MM-DD`).# Arquitetura

## Fluxo principal de dados

```mermaid
flowchart LR
  RAWG[RAWG API] --> Job[refresh-releases job]
  Job --> Cache[.data cache]
  Job --> DB[(Postgres Game)]
  Job --> MC[enrich Metacritic]
  Job --> ST[enrich storeLinks]
  DB --> Page[Next.js pages]
  Page --> UI[Calendar / Day / Game]
  Page --> Aff[affiliates Amazon/Shopee]
  Page --> LiveMC[ensureGameMetacriticScores]
  Page --> LiveST[ensureGameStoreLinks]
```

## Camadas

### 1. Ingestão (background)

- `src/jobs/refresh-releases.ts` — a cada 5 min (bootstrap dos anos suportados, depois rolling com prioridade para o ano/mês correntes)
- Disparado por `src/instrumentation.ts` no runtime Node
- `fetchAllMonthReleases` (`src/lib/rawg.ts`) → cache isolado por ano → `syncGamesToDatabase`
- Depois: `enrichMetacriticScores`, `enrichStoreLinks`

### 2. Persistência

- Prisma model `Game` é a fonte preferida para o calendário
- Fallback: cache em arquivo, depois fetch live RAWG
- Orquestração em `src/lib/releases.ts` → `getMonthReleases`

### 3. Enriquecimento on-demand

Na página `/jogo/[id]`:

- `ensureGameMetacriticScores` — se faltar critic/user (com guardas para lançamentos futuros)
- `ensureGameStoreLinks` — se `storeLinks` ainda for `null`

### 4. UI

- Calendário: `ReleaseCalendar` → `CalendarGrid` (células são `Link` para o dia — **não** aninhar `<a>` dentro)
- Modal: `GameDetail` + `BuyLinks`
- Página: `jogo/[id]/page.tsx` + `GamePageActions`

## Regra de anos do calendário

- `SUPPORTED_YEARS` em `src/lib/types.ts` centraliza os anos aceitos: 2026 e 2027.
- O ano corrente é o padrão quando suportado; caso contrário, o padrão é 2026.
- A página inicial e `GET /api/releases` aceitam `year`; a página de dia deriva o ano da data e rejeita datas fora dos anos suportados.
- `.data/releases-cache.json` separa os meses por ano e converte o formato legado de 2026 durante a leitura.

## Regras críticas (não quebrar)

1. **Sync nunca apaga scores** — RAWG `null` não sobrescreve Metacritic enriquecido (`sync-games.ts`).
2. **Parser Metacritic** usa `data-testid="global-score-value-wrapper"` — não pegar Math.max de todos os títulos da página (pega reviews/related).
3. **Slug aliases** em `metacritic-slugs.ts` (ex.: `rythm-heaven-groove` → `rhythm-heaven-groove`).
4. **Platform overrides** em `platform-overrides.ts` para Switch 2 sem tags RAWG.
5. **Sem `<a>` dentro de `<Link>`** no calendário (badge Metacritic sem `url` no grid).

## Após alterar código de domínio

```bash
graphify update .
```

Consulte o grafo antes de explorar às cegas (`graphify query` / `path` / `explain`).
