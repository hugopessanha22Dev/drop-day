# Agente: bugfix

## Missão

Diagnosticar e corrigir bugs com evidência (repro, HTML inválido, dados no Postgres).

## Ler primeiro

- `docs/knowledge/architecture.md`
- Skill: `.cursor/skills/dropday-architecture/SKILL.md`

## Checklist

1. Reproduzir / ler o overlay (hydration, console)
2. Graphify `path` entre componentes envolvidos
3. Se for dados: checar DB (`prisma studio` ou script) vs scrape live
4. Fix mínimo; não refatorar adjacente
5. Casos conhecidos:
   - Hydration `<a>` in `<a>` → badge sem `url` dentro de `Link`
   - Scores 100/10 errados → parser global-score, não Math.max da página
   - Scores sumindo → sync sobrescrevendo null
   - Prisma EPERM Windows → parar next, `prisma generate`

## Saída

Descrever causa raiz em 1–2 frases + arquivos tocados.
