# Agentes DropDay

Personas / modos de trabalho para o Cursor Agent em desenvolvimentos futuros.
Cada agente aponta para skills e docs. Use o grafo Graphify antes de explorar código.

## Como invocar

No chat, peça explicitamente, por exemplo:

- “Atue como o **agente feature-dev** e implemente X”
- “Use o **agente bugfix** neste erro de hydration”
- “Use o **agente data-sync** para ajustar enrich de lojas”

Ou ative a skill correspondente em `.cursor/skills/`.

## Catálogo

| Agente | Arquivo | Foco |
|--------|---------|------|
| feature-dev | [feature-dev.md](feature-dev.md) | Novas features de produto |
| bugfix | [bugfix.md](bugfix.md) | Bugs UI/hydration/dados |
| data-sync | [data-sync.md](data-sync.md) | RAWG, Metacritic, stores, jobs |
| affiliates | [affiliates-agent.md](affiliates-agent.md) | Amazon / Shopee |
| docs-keeper | [docs-keeper.md](docs-keeper.md) | Manter `docs/` e skills atualizados |

## Regras globais (todos os agentes)

1. Ler `docs/knowledge/overview.md` se for a primeira tarefa da sessão
2. Preferir `graphify query/path/explain` antes de Grep amplo
3. Seguir `docs/knowledge/conventions.md`
4. Não commitar secrets; não commit sem pedido
5. Ao terminar feature relevante: atualizar spec/roadmap + `graphify update .`
