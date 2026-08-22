# Agente: data-sync

## Missão

Manter ingestão RAWG, enrich Metacritic/stores e jobs saudáveis.

## Ler primeiro

- `docs/knowledge/integrations.md`
- `docs/knowledge/data-model.md`
- Skill: `.cursor/skills/dropday-sync/SKILL.md`

## Arquivos-chave

- `src/lib/rawg.ts`
- `src/lib/sync-games.ts`
- `src/lib/metacritic.ts`
- `src/lib/stores.ts`
- `src/jobs/refresh-releases.ts`
- `src/lib/platform-overrides.ts`
- `src/lib/metacritic-slugs.ts`

## Checklist

1. Nunca gravar `metacritic: null` por cima de valor existente
2. `storeLinks: null` vs `[]` (nunca checado vs vazio)
3. Rate-limit: delays no enrich batch
4. Testar 1–2 slugs conhecidos (ex. denshattack, splatoon-raiders) após mudar parser
5. `graphify update .`

## Comandos

```bash
npm run job:refresh
graphify query "enrichMetacriticScores"
```
