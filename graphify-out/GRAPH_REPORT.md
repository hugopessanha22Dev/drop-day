# Graph Report - game-release-calendar  (2026-10-31)

## Corpus Check
- 138 files · ~312,726 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 757 nodes · 1159 edges · 74 communities (61 shown, 13 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.76)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e2ef702e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_types.ts|types.ts]]
- [[_COMMUNITY_devDependencies|devDependencies]]
- [[_COMMUNITY_Game|Game]]
- [[_COMMUNITY_refresh-releases.ts|refresh-releases.ts]]
- [[_COMMUNITY_README|README.md]]
- [[_COMMUNITY_page.tsx|page.tsx]]
- [[_COMMUNITY_What You Must Do When Invoked|What You Must Do When Invoked]]
- [[_COMMUNITY_scripts|scripts]]
- [[_COMMUNITY_compilerOptions|compilerOptions]]
- [[_COMMUNITY_stores.ts|stores.ts]]
- [[_COMMUNITY_rawg.ts|rawg.ts]]
- [[_COMMUNITY_Arquitetura|Arquitetura]]
- [[_COMMUNITY_Entidades|Entidades]]
- [[_COMMUNITY_Escopo entregue|Escopo entregue]]
- [[_COMMUNITY_graphify reference extra exports and benchmark|graphify reference: extra exports and benchmark]]
- [[_COMMUNITY_WebConfig|WebConfig]]
- [[_COMMUNITY_DropDay affiliates|DropDay affiliates]]
- [[_COMMUNITY_Convenções do projeto|Convenções do projeto]]
- [[_COMMUNITY_Integrações|Integrações]]
- [[_COMMUNITY_DropDay — overview|DropDay — overview]]
- [[_COMMUNITY_Roadmap|Roadmap]]
- [[_COMMUNITY_AGENTS.md — DropDay|AGENTS.md — DropDay]]
- [[_COMMUNITY_graphify reference query, path, explain|graphify reference: query, path, explain]]
- [[_COMMUNITY_DropDay data sync|DropDay data sync]]
- [[_COMMUNITY_Spec — Afiliados Amazon & Shopee|Spec — Afiliados Amazon & Shopee]]
- [[_COMMUNITY_DropDay|DropDay]]
- [[_COMMUNITY_DropDay architecture|DropDay architecture]]
- [[_COMMUNITY_DropDay — documentação do projeto|DropDay — documentação do projeto]]
- [[_COMMUNITY_graphify reference add a URL and watch a folder|graphify reference: add a URL and watch a folder]]
- [[_COMMUNITY_graphify reference commit hook and native AGENTS.md integration|graphify reference: commit hook and native AGENTS.md integration]]
- [[_COMMUNITY_graphify reference incremental update and cluster-only|graphify reference: incremental update and cluster-only]]
- [[_COMMUNITY_DropdayApiApplication|DropdayApiApplication]]
- [[_COMMUNITY_DropDay feature checklist|DropDay feature checklist]]
- [[_COMMUNITY_graphify reference GitHub clone and cross-repo merge|graphify reference: GitHub clone and cross-repo merge]]
- [[_COMMUNITY_graphify reference transcribe video and audio|graphify reference: transcribe video and audio]]
- [[_COMMUNITY_next-auth.d.ts|next-auth.d.ts]]
- [[_COMMUNITY_extraction-spec|extraction-spec.md]]
- [[_COMMUNITY_eslint.config.mjs|eslint.config.mjs]]
- [[_COMMUNITY_next.config.ts|next.config.ts]]
- [[_COMMUNITY_postcss.config.mjs|postcss.config.mjs]]
- [[_COMMUNITY_loading.tsx|loading.tsx]]
- [[_COMMUNITY_com.dropdaydropday-api|com.dropday:dropday-api]]
- [[_COMMUNITY_{ GET, POST }|{ GET, POST }]]
- [[_COMMUNITY_DropDay API|DropDay API]]
- [[_COMMUNITY_next-auth.d.ts|next-auth.d.ts]]
- [[_COMMUNITY_recordToolUse.sh script|recordToolUse.sh script]]
- [[_COMMUNITY_eslint.config.mjs|eslint.config.mjs]]
- [[_COMMUNITY_next.config.ts|next.config.ts]]
- [[_COMMUNITY_postcss.config.mjs|postcss.config.mjs]]
- [[_COMMUNITY_recordToolUse.sh script|recordToolUse.sh script]]
- [[_COMMUNITY_{ GET, POST }|{ GET, POST }]]
- [[_COMMUNITY_user-actions.ts|user-actions.ts]]
- [[_COMMUNITY_generate_tests|generate_tests.md]]
- [[_COMMUNITY_backend-api.ts|backend-api.ts]]
- [[_COMMUNITY_vercel.json|vercel.json]]
- [[_COMMUNITY_affiliates.ts|affiliates.ts]]
- [[_COMMUNITY_opsx-explore.prompt|opsx-explore.prompt.md]]
- [[_COMMUNITY_Proposal|Proposal]]
- [[_COMMUNITY_Design|Design]]
- [[_COMMUNITY_Tasks|Tasks]]

## God Nodes (most connected - your core abstractions)
1. `PlatformKey` - 18 edges
2. `GameRelease` - 18 edges
3. `getMonthReleases()` - 16 edges
4. `compilerOptions` - 16 edges
5. `Game` - 15 edges
6. `scripts` - 15 edges
7. `ALL_PLATFORMS` - 13 edges
8. `isSupportedYear()` - 13 edges
9. `What You Must Do When Invoked` - 12 edges
10. `GameService` - 11 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `syncGamesToDatabase()`  [EXTRACTED]
  front-end/scripts/seed-games-from-cache.mts → front-end/src/lib/sync-games.ts
- `GamePage()` --calls--> `formatReleaseDate()`  [EXTRACTED]
  front-end/src/app/jogo/[id]/page.tsx → front-end/src/lib/calendar.ts
- `Home()` --calls--> `getDefaultYear()`  [EXTRACTED]
  front-end/src/app/page.tsx → front-end/src/lib/types.ts
- `DayReleases()` --calls--> `formatReleaseDate()`  [EXTRACTED]
  front-end/src/components/DayReleases.tsx → front-end/src/lib/calendar.ts
- `refreshReleaseMonths()` --calls--> `fetchAllMonthReleases()`  [EXTRACTED]
  front-end/src/jobs/refresh-releases.ts → front-end/src/lib/rawg.ts

## Import Cycles
- None detected.

## Communities (74 total, 13 thin omitted)

### Community 0 - "types.ts"
Cohesion: 0.08
Nodes (44): prisma, main(), GamePage(), Params, toRelease(), BuyLinks(), Props, MetacriticBadge() (+36 more)

### Community 1 - "devDependencies"
Cohesion: 0.06
Nodes (62): GET(), getMonthReleasesMock, DayPage(), Params, SearchParams, Home(), parseMonth(), SearchParams (+54 more)

### Community 2 - "Game"
Cohesion: 0.07
Nodes (25): GameController, Page, Pageable, Game, GameResponse, GameRepository, Page, Pageable (+17 more)

### Community 3 - "refresh-releases.ts"
Cohesion: 0.13
Nodes (22): main(), once, checkSecret(), GET(), POST(), unauthorized(), SiteHeaderYear(), navigation (+14 more)

### Community 4 - "README.md"
Cohesion: 0.06
Nodes (30): Agente: affiliates, Checklist, Ler primeiro, Missão, Não fazer, Status atual, Agente: bugfix, Checklist (+22 more)

### Community 5 - "page.tsx"
Cohesion: 0.18
Nodes (16): PLATFORM_OVERRIDES, CHILD_ID_TO_KEY, CHILD_SLUG_TO_KEY, fetchAllMonthReleases(), fetchMonthReleases(), lastDayOfMonth(), mapPlatforms(), mapRawgGame() (+8 more)

### Community 6 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native AGENTS.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 7 - "scripts"
Cohesion: 0.13
Nodes (14): name, private, scripts, build, db:down, db:migrate, db:studio, db:up (+6 more)

### Community 8 - "compilerOptions"
Cohesion: 0.05
Nodes (36): dependencies, @auth/prisma-adapter, next, next-auth, @prisma/client, react, react-dom, devDependencies (+28 more)

### Community 9 - "stores.ts"
Cohesion: 0.09
Nodes (13): prisma, Params, metadata, orbitron, rajdhani, metadata, { handlers, auth, signIn, signOut }, SiteFooter() (+5 more)

### Community 10 - "rawg.ts"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 11 - "Arquitetura"
Cohesion: 0.15
Nodes (12): 1. Ingestão (background), 2. Persistência, 3. Enriquecimento on-demand, 4. UI, Após alterar código de domínio, Arquitetura, Camadas, Contrato da API Java (+4 more)

### Community 12 - "Entidades"
Cohesion: 0.20
Nodes (9): Comandos DB, Convenções de sync, Entidades, Game, GameComment, Modelo de dados, Tipos TS, User (+ Auth.js Account / Session) (+1 more)

### Community 13 - "Escopo entregue"
Cohesion: 0.20
Nodes (9): Afiliados, Calendário, Conta, Dados, Escopo entregue, Fora do MVP (ver roadmap), Jogo, Objetivo (+1 more)

### Community 14 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 15 - "WebConfig"
Cohesion: 0.36
Nodes (5): Configuration, WebConfig, CorsRegistry, Override, WebMvcConfigurer

### Community 16 - "DropDay affiliates"
Cohesion: 0.29
Nodes (6): DropDay affiliates, Implementation, Never, Spec, Status, When Shopee is approved

### Community 17 - "Convenções do projeto"
Cohesion: 0.29
Nodes (6): Convenções do projeto, Código, Documentação, Idioma, Sync / dados, UI / design

### Community 18 - "Integrações"
Cohesion: 0.29
Nodes (6): Afiliados, Auth (Google), Graphify, Integrações, Metacritic, RAWG

### Community 19 - "DropDay — overview"
Cohesion: 0.29
Nodes (7): DropDay — overview, Env essenciais, Mapa de rotas, Pastas importantes, Produto, Stack, Status afiliados

### Community 20 - "Roadmap"
Cohesion: 0.29
Nodes (6): Agora / bloqueado, Curto prazo, Débito técnico, Longo prazo, Médio prazo, Roadmap

### Community 21 - "AGENTS.md — DropDay"
Cohesion: 0.33
Nodes (6): After code changes, AGENTS.md — DropDay, Current blockers (human), Do not, Mandatory orientation, Project

### Community 22 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 23 - "DropDay data sync"
Cohesion: 0.33
Nodes (5): After changes, DropDay data sync, Invariants, Read, Verify scores

### Community 24 - "Spec — Afiliados Amazon & Shopee"
Cohesion: 0.33
Nodes (6): Comportamento, Critérios de aceite (quando Shopee liberar), Env, Limitações conscientes, Spec — Afiliados Amazon & Shopee, Status

### Community 25 - "DropDay"
Cohesion: 0.33
Nodes (6): Docs para agentes e humanos, DropDay, Graphify (já no projeto), Scripts, Setup rápido, Stack

### Community 27 - "DropDay architecture"
Cohesion: 0.40
Nodes (4): Do not, DropDay architecture, First steps, Key paths

### Community 28 - "DropDay — documentação do projeto"
Cohesion: 0.40
Nodes (5): Agentes documentados, Comece por aqui, DropDay — documentação do projeto, Graphify, Skills do Cursor (projeto)

### Community 29 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 30 - "graphify reference: commit hook and native AGENTS.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native AGENTS.md integration, graphify reference: commit hook and native AGENTS.md integration

### Community 31 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 33 - "DropDay feature checklist"
Cohesion: 0.50
Nodes (3): DropDay feature checklist, Skill routing, Steps

### Community 36 - "next-auth.d.ts"
Cohesion: 0.13
Nodes (14): Available Tools, CI/CD Changes, Configuration Changes, Dependency Changes, Derived Upgrades, Guidelines, Impact Analysis, Options (+6 more)

### Community 38 - "eslint.config.mjs"
Cohesion: 0.20
Nodes (9): Changes Made, Key Risks, Notes, pom.xml, Security Summary, Test Coverage, Test Results, Upgrade Goals (+1 more)

### Community 39 - "next.config.ts"
Cohesion: 0.53
Nodes (4): Configuration, OpenApiConfig, Bean, OpenAPI

### Community 40 - "postcss.config.mjs"
Cohesion: 0.40
Nodes (4): DropDay Developer, Fluxo obrigatorio, Limites arquiteturais, Padroes de qualidade

### Community 41 - "loading.tsx"
Cohesion: 0.50
Nodes (3): Notes, Step Details, Upgrade Progress: dropday-api (20260822171452)

### Community 44 - "{ GET, POST }"
Cohesion: 0.40
Nodes (4): Docker, DropDay API, Endpoints, Executar

### Community 45 - "DropDay API"
Cohesion: 0.50
Nodes (3): Comandos na raiz, Fluxo de Desenvolvimento, Regras de mudanca

### Community 56 - "user-actions.ts"
Cohesion: 0.12
Nodes (24): metadata, SearchParams, CommentView, GameDetail(), Props, GamePageActions(), Props, Profile (+16 more)

### Community 57 - "generate_tests.md"
Cohesion: 0.29
Nodes (6): Final Summary, Plan for Test Generation, Post-Generation Test Summary, Pre-Generation Test Summary, Target Files for Test Generation, Work Progress

### Community 58 - "backend-api.ts"
Cohesion: 0.07
Nodes (27): ADDED Requirements, Purpose, Requirement: Ano padrão, Requirement: Anos suportados, Requirement: API de lançamentos por ano, Requirement: Atualização periódica de 2027, Requirement: Dados isolados por ano, Requirement: Datas válidas por ano (+19 more)

### Community 60 - "affiliates.ts"
Cohesion: 0.17
Nodes (11): Check for context, Ending Discovery, Guardrails, Handling Different Entry Points, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do (+3 more)

### Community 61 - "opsx-explore.prompt.md"
Cohesion: 0.18
Nodes (10): Check for context, Ending Discovery, Guardrails, OpenSpec Awareness, Planning a Change, The Stance, What You Don't Have To Do, What You Might Do (+2 more)

### Community 62 - "Proposal"
Cohesion: 0.25
Nodes (7): Capabilities, Impact, Modified Capabilities, New Capabilities, Proposal, What Changes, Why

### Community 63 - "Design"
Cohesion: 0.29
Nodes (6): Context, Decisions, Design, Goals / Non-Goals, Migration Plan, Risks / Trade-offs

### Community 64 - "Tasks"
Cohesion: 0.29
Nodes (6): 1. Anos suportados e parâmetros, 2. Dados por ano, 3. Rotas e API, 4. Interface, 5. Integração, Tasks

## Knowledge Gaps
- **360 isolated node(s):** `recordToolUse.sh script`, `recordToolUse.sh script`, `com.dropday:dropday-api`, `eslintConfig`, `nextConfig` (+355 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `compilerOptions` to `stores.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `prisma` connect `stores.ts` to `compilerOptions`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `recordToolUse.sh script`, `recordToolUse.sh script`, `com.dropday:dropday-api` to the rest of the system?**
  _360 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07894736842105263 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05708548479632817 - nodes in this community are weakly interconnected._
- **Should `Game` be split into smaller, more focused modules?**
  _Cohesion score 0.07467532467532467 - nodes in this community are weakly interconnected._
- **Should `refresh-releases.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._