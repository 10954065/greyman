# GREYMAN: The New Luxury

A digital flagship concept for **GREYMAN**, the Accra house of leather slides and refined apparel.
*Made slowly. Made imperfectly. Made by a human.*

Designed and built by **Sunleon Router Enterprise** as a presentation to GREYMAN's leadership.

> **Concept preview.** Imagery and copy come from GREYMAN's own public posts. Prices, sizes, stock
> and colourway names are **illustrative demo data**, labelled as such throughout the site, and must be
> replaced with the real catalogue before launch. Payments are wired but inactive until GREYMAN's
> merchant credentials are connected. No transaction is ever simulated.

---

## What's inside

| Area | Highlights |
| --- | --- |
| **Homepage** | Scroll-driven "window" hero that opens from a framed photograph to full bleed, typographic collections index with a cursor-follow preview, swipeable product rail with quick add, manifesto with inlaid imagery, parallax campaign spread, newsletter |
| **Shop** | URL-driven filters (category, size, colour, price, availability), search and sorting; desktop sidebar, mobile bottom sheet |
| **Product pages** | Prerendered URL per colourway, natural-proportion gallery, mobile carousel, zoom with pan, size guide, sold-out states, structured data |
| **Bag & checkout** | Persistent bag synced across tabs; checkout for all 16 Ghana regions; server-side pricing; Paystack card + Mobile Money (MTN MoMo, Telecel Cash, AirtelTigo Money) |
| **Story** | Philosophy page in GREYMAN's own words: scrapbook, the making of the Aura, care |
| **Platform** | SEO metadata, Open Graph, sitemap, robots, JSON-LD, installable PWA manifest, security headers |

Verified on the production build: Lighthouse **100** accessibility, best practices and SEO on the
homepage and product pages; mobile LCP ≈ **1.1s** (4× CPU, Fast 4G) with **zero layout shift**;
no horizontal overflow at 320 to 1920px.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · Motion · Lucide · Zod · Vitest

## Getting started

```bash
npm install
cp .env.example .env.local   # optional; everything runs without it
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (Vitest) |
| `npm run test:coverage` | Tests with coverage (thresholds: 80%) |
| `npm run check` | Lint, typecheck, test and build in one go |

## Project structure

```
src/
  app/
    (home)/            Homepage with the overlay header
    (site)/            Shop, products, collections, philosophy, checkout, client care
    api/               checkout, newsletter, Paystack webhook
    sitemap.ts robots.ts manifest.ts not-found.tsx
  components/
    home/ layout/ product/ shop/ checkout/ ui/
  data/                images, products, collections, site, policies
  lib/
    cart/              pure reducer + localStorage-backed external store
    catalog/           repository, URL query parsing, filter facets
    checkout/          server-side pricing, shared validation schema
    payments/          Paystack integration (server-only)
  types/               catalogue domain model
tests/                 unit tests
```

## Replacing the demo catalogue

All catalogue access goes through `src/lib/catalog/repository.ts`. To go live:

1. Replace `src/data/products.ts` with GREYMAN's real products, prices (in pesewas), sizes and stock,
   or point the repository at a CMS or commerce backend.
2. Remove the `isDemo` flag and the `DemoNote` labels.
3. Confirm the draft shipping, returns and terms copy in `src/data/policies.ts`.

## Turning on payments

1. Create or open GREYMAN's Paystack merchant account (Ghana, GHS).
2. Set `PAYSTACK_SECRET_KEY` and `NEXT_PUBLIC_SITE_URL` in the hosting environment.
3. In the Paystack dashboard, set the webhook URL to `<site>/api/webhooks/paystack`.
4. Connect an order store and complete fulfilment in the webhook handler (marked in code).

The server always re-prices the bag from the catalogue, hands payment to Paystack's hosted page, and
verifies every transaction with Paystack before confirming it.

## Imagery and rights

Photography in `public/images/greyman` is © GREYMAN, sourced from the public
[@greymanluxury](https://www.instagram.com/greymanluxury/) profile for the purpose of this proposal.
`src/data/images.ts` records the provenance and dimensions of every frame.
