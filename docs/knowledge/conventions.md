# Convenções do projeto

## Código

- TypeScript estrito; preferir tipos em `src/lib/types.ts`
- Server Components por padrão; `"use client"` só quando necessário (modais, forms, transitions)
- Não commitar secrets (`.env.local`)
- Não criar commits a menos que o usuário peça
- Após mudanças de schema Prisma no Windows: parar `next dev` → `npx prisma generate` → subir de novo

## UI / design

- Brand HUD: Orbitron + Rajdhani, tema escuro gamer (já estabelecido — preservar)
- Evitar layouts genéricos “AI purple/cream”
- Calendário: **não** aninhar links (`MetacriticBadge` sem `url` dentro de `Link` do dia)
- `BuyLinks`: seção digital (RAWG/fallback) + seção afiliados (Amazon/Shopee)

## Sync / dados

- Nunca sobrescrever scores enriquecidos com `null` da RAWG
- Preferir enriquecimento em batch no job + ensure on-demand na página do jogo
- Novos slugs Metacritic problemáticos → `METACRITIC_SLUG_ALIASES`
- Switch 2 / plataformas faltando → `PLATFORM_OVERRIDES`

## Documentação

- Knowledge/specs/agents em `docs/`
- Skills em `.cursor/skills/`
- Atualizar `docs/specs/roadmap.md` quando fechar ou abrir features

## Idioma

- UI do produto em **português (BR)**
- Docs e skills podem ser PT; nomes de symbols/código em inglês
