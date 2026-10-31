# Design

## Context

O ano 2026 está fixo em `CALENDAR_YEAR` (`front-end/src/lib/types.ts`) e é usado por páginas, API, cache em arquivo e job de refresh. O fluxo de dados é banco (Prisma) → cache em arquivo → RAWG. Funções como `fetchAllMonthReleases`, `monthDateRange` e `getGamesFromDatabase` já recebem o ano como parâmetro. O cache em arquivo guarda um único ano e zera quando o ano difere. Ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Lista central de anos suportados, usada por toda validação.
- Cache e job cientes do ano.

**Non-Goals:**
- Mudar o backend Java, o schema do banco ou os invariantes de sync do Metacritic.
- Suportar anos arbitrários ou anos anteriores a 2026.

## Decisions

- **Constantes**: `SUPPORTED_YEARS = [2026, 2027]` e `getDefaultYear()` em `types.ts`. `CALENDAR_YEAR` deixa de existir. Alternativa descartada: aceitar qualquer ano, porque o job e a cota da RAWG ficariam sem limite.
- **Parâmetro `year`** na query da home e da API; a página de dia deriva o ano da data. Um helper `parseYearParam` em `params.ts` valida e aplica o padrão.
- **Cache em arquivo por ano**: o formato passa a `{ years: { "2026": { months }, "2027": { months } } }`. O cache antigo (`{year, months}`) é lido e convertido na primeira leitura. Alternativa: um arquivo por ano, descartada por ser mais complexa de limpar.
- **Seletor de ano** como componente de links (sem JS de cliente adicional) no `ReleaseCalendar`, preservando `platforms`. Ao trocar de ano, o mês vai para janeiro, ou para o mês corrente se for o ano corrente.
- **Job de refresh**: itera os anos suportados, priorizando o ano corrente e o mês corrente; 2027 usa o mesmo ritmo de rotação por mês.
- **Cabeçalho e título** recebem o ano por prop.

## Risks / Trade-offs

- [Poucos jogos datados em 2027 na RAWG] → mensagem de mês vazio e jogos TBA tratados como hoje.
- [Mais chamadas à RAWG por causa do segundo ano] → o job espalha os meses em ticks e o banco serve as leituras.
- [Cache antigo incompatível] → conversão na leitura, com fallback para cache vazio.
- [Tipo `CALENDAR_YEAR` usado em muitos arquivos] → tsc aponta todos os usos restantes.

## Migration Plan

1. Introduzir as constantes e helpers; trocar usos de `CALENDAR_YEAR`.
2. Migrar o formato do cache de forma retrocompatível.
3. Rodar o job para popular 2027. Rollback: reverter o código; o cache novo é ignorado e regenerado.
