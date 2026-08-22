---
name: dropday-affiliates
description: Amazon and Shopee affiliate deep-links for DropDay. Use when editing affiliates.ts, BuyLinks, affiliate env vars, or when Shopee approval completes.
---

# DropDay affiliates

## Status

- Amazon: ready (needs `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`)
- Shopee: **waiting for affiliate program approval** — code ready

## Spec

Read `docs/specs/affiliates.md`.

## Implementation

- Builder: `src/lib/affiliates.ts`
- UI: `src/components/BuyLinks.tsx` (separate “Amazon & Shopee” section)
- Env examples: `.env.example`

## When Shopee is approved

1. Get Affiliate ID from [affiliate.shopee.com.br](https://affiliate.shopee.com.br) → account settings
2. Set `NEXT_PUBLIC_SHOPEE_AFFILIATE_ID=...` in `.env.local`
3. Restart `npm run dev`
4. Click through from a game page and confirm tracking in the Shopee portal
5. Update `docs/specs/affiliates.md` checklist

## Never

- Commit real affiliate IDs if the user prefers them private (`.env.local` only)
- Replace digital store links with affiliate-only links
