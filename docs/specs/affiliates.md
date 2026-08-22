# Spec — Afiliados Amazon & Shopee

## Status

| Item | Status |
|------|--------|
| Implementação de deep-links | Feito (`src/lib/affiliates.ts`, `BuyLinks`) |
| Amazon Associates tag | Aguardando usuário configurar env |
| Shopee Affiliate | **Aguardando aprovação** da Shopee |

## Comportamento

Para cada jogo exibido em detalhe/modal:

1. Montar query: `"{gameName} jogo"`
2. Se `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` → botão Amazon (busca + `tag=`)
3. Se `NEXT_PUBLIC_SHOPEE_AFFILIATE_ID` **ou** template → botão Shopee
4. Sempre `rel="noopener noreferrer sponsored"`

## Env

```env
NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=
NEXT_PUBLIC_AMAZON_DOMAIN=www.amazon.com.br
NEXT_PUBLIC_SHOPEE_AFFILIATE_ID=
# opcional, sobrescreve o ID:
NEXT_PUBLIC_SHOPEE_AFFILIATE_SEARCH_TEMPLATE=https://shopee.com.br/search?keyword={queryEncoded}&utm_source=an_XXXX&utm_medium=affiliates&utm_campaign=dropday&utm_content=----
```

## Limitações conscientes

- Não resolve produto único (ASIN / itemId Shopee)
- Shopee recomenda gerar links no portal; deep-link de busca + `utm_source` é MVP até API/aprovação
- Quando aprovado: configurar ID e validar 1 clique no painel de afiliados

## Critérios de aceite (quando Shopee liberar)

- [ ] ID no `.env.local`
- [ ] Botão Shopee visível na página do jogo
- [ ] Clique aparece no painel (ou cookie de afiliado setado)
- [ ] Documentação em `docs/knowledge/integrations.md` atualizada se o formato do link mudar
