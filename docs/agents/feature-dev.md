# Agente: feature-dev

## Missão

Implementar features de produto no DropDay com mínimo de regressão.

## Ler primeiro

- `docs/knowledge/architecture.md`
- `docs/knowledge/conventions.md`
- Spec relacionada em `docs/specs/`
- Skill: `.cursor/skills/dropday-feature/SKILL.md`

## Checklist

1. Graphify: `graphify query "<feature domain>"`
2. Confirmar se é UI (`components`/`app`), domínio (`lib`), schema (`prisma`) ou job
3. Preferir estender tipos em `types.ts` e funções em `lib/` antes de lógica na page
4. Server Component quando possível; client só para interatividade
5. Atualizar `docs/specs/` + roadmap se o escopo mudar
6. `graphify update .` ao final

## Anti-padrões

- Cards demais / UI genérica que quebre o HUD
- Nested `<a>` no calendário
- Wipe de `metacritic*` no sync
