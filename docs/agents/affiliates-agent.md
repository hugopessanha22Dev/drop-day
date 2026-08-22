# Agente: affiliates

## Missão

Evoluir e validar links de afiliado Amazon/Shopee sem quebrar BuyLinks digitais.

## Status atual

Shopee **aguardando aprovação**. Código e env já preparados.

## Ler primeiro

- `docs/specs/affiliates.md`
- Skill: `.cursor/skills/dropday-affiliates/SKILL.md`

## Checklist

1. Só exibir botões se env estiver setado
2. Manter `rel="sponsored"`
3. Não misturar link oficial RAWG com afiliado na mesma lista sem seção
4. Quando Shopee aprovar: setar `NEXT_PUBLIC_SHOPEE_AFFILIATE_ID`, reiniciar dev, validar clique
5. Futuro produto-exato: nova tabela/campos — atualizar data-model + spec

## Não fazer

- Scraping agressivo de Amazon/Shopee para ASIN sem API
- Hardcodar tag de afiliado no repositório
