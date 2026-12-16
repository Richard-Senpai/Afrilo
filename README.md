# Afrilo

> **fashion rooted in culture.**  
> *only the best for the best, available for all sizes and all ages.*

A high-end African-culture fashion web store celebrating heritage textiles (**adire**, **mudcloth**, **batik**) built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Supabase** (Auth + Postgres + Storage with Row Level Security), and **Paystack (NGN)**.

---

## Brand Design System (Strict)

All brand tokens live in a single source of truth at [`src/styles/tokens.css`](src/styles/tokens.css) (mirrored in [`src/config/tokens.ts`](src/config/tokens.ts)):

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary | `--color-burgundy` | `#7C031D` | Primary actions, headings, footer, logo on light surfaces |
| Background / Secondary | `--color-blush` | `#F9E2EA` | Soft editorial surfaces, secondary CTAs, logo on burgundy |
| Optional Mid-Tone | `--color-muted-rose` | `#B87080` | Hovers & borders only |
| Neutrals | `--color-black` / `--color-white` | `#000000` / `#FFFFFF` | Typography inks & gallery surfaces |

- **Headings:** Self-hosted **Aileron** (`.woff2` in `public/fonts/`, loaded via `next/font/local` with `display: "swap"`).
- **Body:** **Poppins** (loaded with `font-display: swap` via `next/font/google`).
- **Logo:** Placeholder radiating sunburst arc + solid pillar (`"a"`) and lowercase `afrilo` wordmark in [`src/components/layout/BrandLogo.tsx`](src/components/layout/BrandLogo.tsx) (blush on burgundy, burgundy on blush/white) — ready to swap with supplied SVGs.

---

## Folder Structure

```text
├── public/
│   ├── fonts/                        # Self-hosted Aileron .woff2 weights (400, 600, 700, 800)
│   └── images/editorial/             # Editorial African textile campaign imagery
├── supabase/
│   └── migrations/
│       └── 0001_initial_schema.sql   # Postgres schema + strict Row Level Security (RLS) policies
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout (fonts, global styles, CartProvider)
│   │   └── (storefront)/             # Public storefront routes & shell (Header, Footer, MobileBottomBar, CartDrawer)
│   │       ├── page.tsx              # Home page
│   │       ├── design-system/        # Phase 1 interactive token & UI primitive showcase
│   │       ├── shop/                 # Phase 2 filterable storefront
│   │       ├── about/                # Phase 2 brand story
│   │       ├── wishlist/             # Phase 2/3 saved pieces
│   │       ├── cart/                 # Phase 3 full bag page
│   │       ├── checkout/             # Phase 3 account-gated Paystack checkout
│   │       ├── account/              # Phase 3 customer dashboard
│   │       ├── contact/              # Phase 2 contact atelier
│   │       ├── faq/                  # Phase 2 FAQ
│   │       └── shipping-returns/     # Phase 2 shipping & returns
│   ├── components/
│   │   ├── ui/                       # Button, Input, Select, Badge, Container, Drawer, Modal, Skeleton
│   │   ├── layout/                   # Header, Footer, MobileBottomBar, BrandLogo, SearchOverlay
│   │   └── cart/                     # CartDrawer
│   ├── features/
│   │   └── cart/                     # CartContext (guest localStorage persistence)
│   ├── hooks/                        # useCart (and Phase 2–5 hooks)
│   ├── lib/
│   │   ├── db/                       # Database repository interfaces + Supabase client factories
│   │   ├── auth/                     # Auth & RBAC interfaces + Supabase session/admin guards
│   │   ├── payments/                 # Gateway-agnostic PaymentGateway interface + Paystack TEST adapter
│   │   └── utils/                    # cn, Naira/kobo currency formatting, slugs
│   ├── config/                       # tokens.ts, fonts.ts, site.ts, navigation.ts, env.ts
│   ├── styles/
│   │   ├── tokens.css                # Single source of truth for design tokens
│   │   └── globals.css               # Tailwind v4 theme bridge + base styles
│   └── types/                        # Product, Cart, Order, User, Payment, Event TypeScript contracts
├── .env.example                      # Environment variable template (never commit .env.local)
└── GEMINI.md                         # Project branching rules
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` (already gitignored) and fill in your Supabase and Paystack **TEST** keys:
   ```bash
   cp .env.example .env.local
   ```

3. **Apply Supabase Schema & Row Level Security (RLS):**
   Run [`supabase/migrations/0001_initial_schema.sql`](supabase/migrations/0001_initial_schema.sql) in your Supabase SQL Editor (or via Supabase CLI). This enables RLS on every table so:
   - Customers can only view/edit their own profile (without elevating `role`), addresses, wishlists, events, and orders.
   - Only `role = 'admin'` users can create/update/delete products, variants, categories, collections, upload to the `product-images` bucket, or manage order statuses.

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` for the storefront and `http://localhost:3000/design-system` to inspect the Phase 1 design system.

---

## Environment Variables

All secrets belong exclusively in `.env.local` (never committed):

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Base storefront URL (`http://localhost:3000` locally) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase public anon key (enforced by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server only** | Trusted server key for webhook/admin backend verification |
| `NEXT_PUBLIC_PAYSTACK_MODE` | Public | Defaults to `test`; locked to test keys until explicitly changed to `live` |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Public | Paystack test public key (`pk_test_...`) |
| `PAYSTACK_SECRET_KEY` | **Server only** | Paystack test secret key (`sk_test_...`) |
| `PAYSTACK_WEBHOOK_SECRET` | **Server only** | Secret for verifying Paystack webhook signatures |

---

## Phased Roadmap

- [x] **Phase 1 — Design Tokens & Layout** (Tokens, self-hosted Aileron + Poppins, placeholder logo SVGs, responsive shell, UI primitives, Supabase/Paystack interfaces, RLS schema)
- [x] **Phase 2 — Storefront** (24-product seeded repository behind `src/lib/db` & `src/services`, full Home, URL-synced Shop with filters/sort/search/pagination & mobile slide-in drawer, Product Detail with zoom/size guide/JSON-LD, guest Wishlist, About, Contact, FAQ, Shipping & Returns)
- [ ] **Phase 3 — Auth, Cart & Checkout** (Guest-to-account cart merge at checkout, Customer Dashboard, Paystack TEST NGN checkout)
- [ ] **Phase 4 — Role-Protected Admin (`/admin`)** (Admin auth, KPI dashboard, Product CRUD + multi-image upload, Order status management, Customers & Taxonomy)
- [ ] **Phase 5 — Personalisation** (Behaviour tracking & "Recommended for you" rails with bestseller fallbacks)
- [ ] **Phase 6 — Performance & Accessibility Pass** (Lighthouse 90+ tuning, caching/ISR, full keyboard & contrast verification)
