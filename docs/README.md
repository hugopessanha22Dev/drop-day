# DropDay — documentação do projeto

Índice da base de conhecimento, specs e agentes para desenvolvimento futuro.

## Comece por aqui

| Documento | Para quê |
|-----------|----------|
| [knowledge/overview.md](knowledge/overview.md) | O que é o DropDay, stack e mapa rápido |
| [knowledge/architecture.md](knowledge/architecture.md) | Fluxo de dados, pastas e jobs |
| [knowledge/data-model.md](knowledge/data-model.md) | Prisma / Postgres |
| [knowledge/integrations.md](knowledge/integrations.md) | RAWG, Metacritic, Auth, afiliados |
| [knowledge/conventions.md](knowledge/conventions.md) | Regras de código e UI |
| [specs/mvp.md](specs/mvp.md) | Spec do MVP atual |
| [specs/affiliates.md](specs/affiliates.md) | Spec Amazon / Shopee (Shopee pendente aprovação) |
| [specs/roadmap.md](specs/roadmap.md) | Próximas features |
| [agents/README.md](agents/README.md) | Como usar os agentes / skills |

## Graphify

O projeto usa [Graphify](https://graphify.net/) para um knowledge graph do código.

- Skill: `.agents/skills/graphify/`
- Regra Cursor: `.cursor/rules/graphify.mdc`
- Saída: `graphify-out/graph.json`

Comandos úteis:

```bash
graphify update .                 # atualiza o grafo (AST, sem LLM)
graphify query "onde sync metacritic?"
graphify path "BuyLinks" "affiliates"
graphify explain "syncGamesToDatabase"
```

Após mudanças grandes de código, rode `graphify update .`.

## Skills do Cursor (projeto)

| Skill | Quando usar |
|-------|-------------|
| `.cursor/skills/dropday-architecture/` | Orientar-se no codebase / nova feature |
| `.cursor/skills/dropday-sync/` | Sync RAWG, Metacritic, stores, jobs |
| `.cursor/skills/dropday-affiliates/` | Links Amazon / Shopee |
| `.cursor/skills/dropday-feature/` | Checklist para implementar features |

## Agentes documentados

Ver [agents/README.md](agents/README.md).
