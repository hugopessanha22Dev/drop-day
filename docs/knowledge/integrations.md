# Integrações

## RAWG

- Listagem mensal: `GET /api/games?dates=YYYY-MM-DD,YYYY-MM-DD`
- Lojas: `GET /api/games/{id}/stores` → `src/lib/stores.ts`
- Env: `RAWG_API_KEY`
- Mapeamento de plataformas: `src/lib/rawg.ts` + overrides

## Metacritic

- Sem API oficial — HTML scrape em `src/lib/metacritic.ts`
- Preferir **global score** (`global-score-value-wrapper`)
- Fallback: primeiro metascore `xlarge` da página do jogo
- User score: global na página principal; senão páginas `user-reviews/?platform=...`
- Aliases: `src/lib/metacritic-slugs.ts`

## Auth (Google)

- `src/auth.ts` + Prisma adapter
- Env: `AUTH_SECRET`, `AUTH_URL`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`
- Redirect: `{AUTH_URL}/api/auth/callback/google`

## Afiliados

Arquivo: `src/lib/affiliates.ts` · UI: `BuyLinks`

| Rede | Env | Status |
|------|-----|--------|
| Amazon Associates BR | `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`, `NEXT_PUBLIC_AMAZON_DOMAIN` | Pronto |
| Shopee | `NEXT_PUBLIC_SHOPEE_AFFILIATE_ID` ou `*_SEARCH_TEMPLATE` | **Aguardando aprovação** |

Links são deep-links de **busca** pelo nome do jogo (`{nome} jogo`), não ASIN/produto fixo.

## Graphify

- CLI: pacote PyPI `graphifyy` → comando `graphify`
- Já instalado no projeto (`--project` cursor + agents)
- Grafo: `graphify-out/`
