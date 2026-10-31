# Proposal

## Why

O DropDay só exibe 2026: o ano está fixo na constante `CALENDAR_YEAR` (`front-end/src/lib/types.ts`), usada em páginas, API, cache e job de atualização. Para acompanhar os lançamentos de 2027 sem perder os dados de 2026, o calendário precisa suportar mais de um ano.

## What Changes

- Adicionar o calendário de **2027**, convivendo com 2026, com um **seletor de ano** na tela principal.
- Substituir o ano fixo por uma lista de anos suportados (2026 e 2027) e um ano padrão.
- Aceitar o parâmetro `year` na página inicial, na página de dia (`/dia/YYYY-MM-DD`) e em `GET /api/releases`, validando contra os anos suportados.
- Tornar o cache de arquivo (`.data/releases-cache.json`) e o job de atualização cientes do ano, para que 2027 seja carregado e mantido sem sobrescrever 2026.
- Manter os links de navegação (mês anterior/próximo, filtros de plataforma, voltar do dia) preservando o ano selecionado.
- Exibir o ano selecionado no cabeçalho e no título do calendário.
- **BREAKING**: o formato do arquivo de cache muda de um único ano para vários; o cache antigo deve ser migrado ou regenerado.

## Capabilities

### New Capabilities
- `release-calendar-years`: seleção e navegação entre anos suportados (2026 e 2027), validação do ano em páginas e API, e carregamento/atualização dos lançamentos por ano.

### Modified Capabilities

Nenhuma. O projeto ainda não possui specs em `openspec/specs/`.

## Impact

- Frontend: `front-end/src/lib/types.ts`, `params.ts`, `releases-store.ts`, `releases.ts`, `calendar.ts`.
- Rotas e componentes: `app/page.tsx`, `app/dia/[date]/page.tsx`, `app/api/releases/route.ts`, `ReleaseCalendar.tsx`, `CalendarGrid.tsx`, `SiteHeader.tsx`.
- Job: `jobs/refresh-releases.ts` (meses a atualizar por ano).
- Backend Java: `GET /api/games` já filtra por intervalo `from`/`to`; sem mudança de contrato esperada.
- Banco: a tabela `Game` já guarda a data de lançamento; sem migration prevista.
- Dependência externa: RAWG, que pode ter poucos jogos de 2027 datados no momento.
