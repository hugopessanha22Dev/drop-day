# Modelo de dados

Fonte: `prisma/schema.prisma` + Postgres via Docker (`docker-compose.yml`).

## Entidades

### User (+ Auth.js Account / Session)

Perfil social e gamertags:

- `bio`, `twitterUrl`, `instagramUrl`, `discordTag`, `twitchUrl`, `youtubeUrl`, `steamUrl`
- `gamertagPc`, `gamertagPlaystation`, `gamertagXbox`, `gamertagSwitch`, `gamertagSwitch2`

### Game

| Campo | Notas |
|-------|--------|
| `id` | ID RAWG (PK) |
| `slug` | Slug RAWG; Metacritic pode precisar de alias |
| `released` | Date (UTC date) |
| `platforms` | `String[]` — keys: `pc`, `playstation`, `xbox`, `switch`, `switch2` |
| `metacritic` | Int 0–100 (críticos) |
| `metacriticUser` | Float 0–10 |
| `metacriticUrl` | URL canônica (com alias) |
| `storeLinks` | JSON `[{ id, name, url }]` — `null` = nunca checado; `[]` = checado sem lojas |
| `rawgUpdatedAt` | Último sync RAWG |

### WishlistItem

`userId` + `gameId` unique; `note` opcional.

### GameComment

Comentários por jogo; ordenar por `createdAt` desc na UI.

## Convenções de sync

- **Create:** grava o que a RAWG trouxer
- **Update:** só escreve `metacritic` / `metacriticUser` se o valor novo **não for null**
- `storeLinks`: preenchido por `ensureGameStoreLinks` / `enrichStoreLinks`, não pelo list endpoint da RAWG

## Comandos DB

```bash
npm run db:up
npm run db:migrate   # ou prisma db push em dev
npx prisma generate  # reinicie o next se der EPERM no Windows
npx prisma studio
```

## Tipos TS

`src/lib/types.ts` — `GameRelease`, `PlatformKey`, `StoreLink`, `PLATFORM_META`.
