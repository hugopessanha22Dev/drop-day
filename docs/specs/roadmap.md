# Roadmap

## Concluído

- [x] Calendário para 2026 e 2027 com seletor de ano e cache isolado por ano

## Agora / bloqueado

1. **Shopee afiliado** — aguardar aprovação; depois só env + teste
2. **Amazon tag** — usuário cola Associates tag no `.env.local`

## Curto prazo

- [ ] Página “Sobre / Divulgação” com disclosure de afiliados (obrigatório em vários programas)
- [ ] `graphify update` no script `post-feature` / doc de PR checklist
- [ ] Melhorar cobertura de `storeLinks` no job (priorizar jogos lançados)
- [ ] Alias Metacritic sob demanda (admin ou tabela) quando scrape 404

## Médio prazo

- [ ] Mapeamento manual/opcional ASIN Amazon e item Shopee por `gameId`
- [ ] Alertas de lançamento (email / Discord webhook) para wishlist
- [ ] Filtro “já lançou” / “em breve” no calendário
- [ ] SEO: metadata Open Graph por jogo

## Longo prazo

- [ ] PA-API Amazon / Open API Shopee para produto exato
- [ ] Moderação de comentários
- [ ] i18n (EN)
- [ ] Deploy produção (Vercel + Postgres gerenciado)

## Débito técnico

- Reiniciar `next` + `prisma generate` após schema no Windows
- Avaliar rate-limit Metacritic no enrich batch
- README raiz ainda é template create-next-app — substituir apontando para `docs/`
