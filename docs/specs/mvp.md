# Spec — MVP DropDay (atual)

## Objetivo

Calendário de lançamentos 2026 com detalhe de jogo, notas Metacritic, lojas e área logada.

## Escopo entregue

### Calendário

- [x] Grid mensal por plataformas (PC, PS, Xbox, Switch, Switch 2)
- [x] Capas, chips de plataforma, badge “Out” se lançado
- [x] Chip Metacritic (critic e/ou user) sem link aninhado
- [x] Clique no dia → `/dia/[date]`

### Jogo

- [x] Página `/jogo/[id]` com capa, plataformas, Metacritic card
- [x] Ensure on-demand de scores e store links
- [x] Buy links digitais (RAWG) + fallbacks de busca
- [x] Wishlist + comentários (logado)

### Conta

- [x] Login Google
- [x] Perfil (redes + gamertags)
- [x] Wishlist com notas

### Dados

- [x] Postgres + Prisma
- [x] Job refresh 5 min
- [x] Enrich Metacritic + stores em batch
- [x] Platform overrides Switch 2

### Afiliados

- [x] Código Amazon/Shopee
- [ ] Tag Amazon no env (usuário)
- [ ] Aprovação Shopee (usuário — em espera)

## Fora do MVP (ver roadmap)

- ASIN/produto afiliado por jogo
- Notificações de lançamento
- App mobile
- Moderação avançada de comentários
