# Tasks

## 1. Anos suportados e parâmetros

- [x] 1.1 Em `front-end/src/lib/types.ts`, substituir `CALENDAR_YEAR` por `SUPPORTED_YEARS` e `getDefaultYear()`; verificar com `npx tsc --noEmit` que todos os usos restantes foram listados
- [x] 1.2 Em `front-end/src/lib/params.ts`, adicionar `parseYearParam` e ajustar `parseDayParam` para anos suportados e datas válidas; verificar com testes vitest (2027 válido, 2028 e 2027-02-30 inválidos)

## 2. Dados por ano

- [x] 2.1 Em `releases-store.ts`, mudar o cache para o formato por ano, convertendo o formato antigo; verificar com teste vitest de leitura do formato antigo e de escrita isolada por ano
- [x] 2.2 Em `releases.ts`, `sync-games.ts` e `backend-api.ts`, passar o ano em `getMonthReleases`; verificar com teste de que 2027 não altera 2026
- [x] 2.3 Em `jobs/refresh-releases.ts`, iterar os anos suportados priorizando ano e mês correntes; verificar com teste de `monthsForTick` e execução do job populando 2027

## 3. Rotas e API

- [x] 3.1 Em `app/api/releases/route.ts`, aceitar `year` com padrão e erro 400 para ano inválido; verificar com `curl` em `year=2027&month=3` e `year=2030`
- [x] 3.2 Em `app/page.tsx` e `app/dia/[date]/page.tsx`, usar o ano da query e da data; verificar abrindo `/?year=2027` e `/dia/2027-03-15`, e 404 em `/dia/2028-01-10`

## 4. Interface

- [x] 4.1 Criar o seletor de ano em `ReleaseCalendar.tsx` preservando `platforms` e o mês conforme a spec; verificar no navegador alternando 2026 e 2027
- [x] 4.2 Propagar o ano em `SiteHeader.tsx`, `CalendarGrid.tsx` e nos links de mês e de voltar; verificar que navegar por todos os meses de 2027 mantém o ano
- [x] 4.3 Exibir mensagem de mês sem lançamentos; verificar em um mês de 2027 vazio

## 5. Integração

- [x] 5.1 Rodar `npm run lint`, `npx tsc --noEmit` e `npx vitest run` em `front-end`, e `graphify update .`
- [x] 5.2 Atualizar `docs/knowledge/` com a regra de anos suportados e verificar que o texto reflete o código
