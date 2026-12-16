# Afrilo

> **fashion rooted in culture.**  
> *only the best for the best, available for all sizes and all ages.*

A high-end African-culture fashion web store celebrating heritage textiles (**adire**, **mudcloth**, **batik**, **aso-oke**) built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Supabase** (Auth + Postgres + Storage with Row Level Security), **Paystack (NGN TEST mode)**, and **Resend** transactional emails.

---

## Brand Design System (Strict)

All brand tokens live in [`src/styles/tokens.css`](src/styles/tokens.css) (mirrored in [`src/config/tokens.ts`](src/config/tokens.ts)):

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary | `--color-burgundy` | `#7C031D` | Primary actions, headings, footer, logo on light surfaces |
| Background / Secondary | `--color-blush` | `#F9E2EA` | Soft editorial surfaces, secondary CTAs, logo on burgundy |
| Optional Mid-Tone | `--color-muted-rose` | `#B87080` | Hovers & borders only |
| Neutrals | `--color-black` / `--color-white` | `#000000` / `#FFFFFF` | Typography inks & gallery surfaces |

- **Headings:** Self-hosted **Aileron** (`.woff2` in `public/fonts/`, loaded via `next/font/local` with `display: "swap"`).
- **Body:** **Poppins** (`font-display: swap` via `next/font/google`).
- **Logo:** Placeholder sunburst arc + solid pillar (`"a"`) and lowercase `afrilo` wordmark in [`src/components/layout/BrandLogo.tsx`](src/components/layout/BrandLogo.tsx).

---

## Supabase & `.env.local` Setup Guide

Copy `.env.example` to `.env.local` (already gitignored — **never commit `.env.local`**):

```bash
cp .env.example .env.local
```

### 1. Required `.env.local` Variables

| Variable | Where to Find It | Scope |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` locally (or your deployed domain) | Public |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → **Project Settings → API → Project URL** | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → **Project Settings → API → `anon` `public` key** | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → **Project Settings → API → `service_role` secret** | **Server only** |
| `NEXT_PUBLIC_PAYSTACK_MODE` | Keep `test` until ready to go live | Public |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack → **Settings → API Keys & Webhooks → Test Public Key** (`pk_test_...`) | Public |
| `PAYSTACK_SECRET_KEY` | Paystack → **Settings → API Keys & Webhooks → Test Secret Key** (`sk_test_...`) | **Server only** |
| `PAYSTACK_WEBHOOK_SECRET` | Same as `PAYSTACK_SECRET_KEY` (used for `x-paystack-signature` HMAC-SHA512 verification) | **Server only** |
| `RESEND_API_KEY` | [Resend](https://resend.com) → **API Keys** (`re_...`) for order confirmation emails | **Server only** |
| `EMAIL_FROM` | Verified sender in Resend (e.g. `Afrilo Atelier <orders@yourdomain.com>` or `onboarding@resend.dev` for testing) | **Server only** |

### 2. Run the Supabase SQL Migrations (in Order)

Open your Supabase Dashboard → **SQL Editor → New query** and run these 3 files in order (or use `supabase db push` via Supabase CLI):

1. [`supabase/migrations/0001_initial_schema.sql`](supabase/migrations/0001_initial_schema.sql) — Creates all tables, `is_admin()` helper, signup profile trigger, Storage `product-images` bucket, and strict **Row Level Security (RLS)** policies.
2. [`supabase/migrations/0002_phase3_checkout_and_carts.sql`](supabase/migrations/0002_phase3_checkout_and_carts.sql) — Adds RLS-protected `cart_items`, server-only `pending_checkouts`, and the atomic row-locked `finalize_paid_order()` RPC (prevents overselling & duplicate orders).
3. [`supabase/migrations/0003_seed_catalog.sql`](supabase/migrations/0003_seed_catalog.sql) — Idempotently seeds the 6 categories, 4 heritage collections, 24 products, and 333 variants.

### 3. Enable Auth Providers & Redirect URLs in Supabase

- **Authentication → Providers → Email:** Ensure **Confirm email** is enabled.
- **Authentication → Providers → Google:** Enable Google and paste your Google OAuth Client ID & Secret.
- **Authentication → URL Configuration:**
  - **Site URL:** `http://localhost:3000` (or production URL)
  - **Redirect URLs:** Add `http://localhost:3000/auth/callback` (and `https://your-domain.com/auth/callback` when deployed).

### 4. Configure Paystack Test Webhook

In Paystack Dashboard (Test Mode) → **Settings → API Keys & Webhooks**:
- **Test Webhook URL:** `https://your-domain.com/api/webhooks/paystack`
- **Test Callback URL:** `https://your-domain.com/api/payments/paystack/callback`

---

## Local Development

```bash
npm install
npm run dev
```

Run checks before pushing:

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Folder Map

```text
├── public/
│   ├── fonts/                        # Self-hosted Aileron .woff2 weights
│   └── images/editorial/             # Editorial African textile campaign & catalog photos
├── supabase/migrations/
│   ├── 0001_initial_schema.sql       # Tables + strict RLS policies + Storage bucket
│   ├── 0002_phase3_checkout_and_carts.sql # Synced carts + pending checkouts + row-locked finalize RPC
│   └── 0003_seed_catalog.sql         # Idempotent 24-product / 333-variant seed
└── src/
    ├── middleware.ts                 # SSR session refresh + /account & /checkout auth redirect
    ├── app/
    │   ├── (auth)/                   # /login, /signup, /forgot-password, /reset-password
    │   ├── auth/callback/route.ts    # PKCE exchange (email verification, Google OAuth, reset)
    │   ├── (storefront)/             # Home, Shop, Product Detail, Cart, Checkout, Confirmation,
    │   │                             # Wishlist, Account Dashboard, About, Contact, FAQ, Shipping
    │   └── api/
    │       ├── auth/logout/          # Server sign-out
    │       ├── account/              # Profile & Saved Addresses CRUD (Zod-validated)
    │       ├── cart/merge/           # Guest-to-account cart merge
    │       ├── wishlist/merge/       # Guest-to-account wishlist merge
    │       ├── checkout/initialize/  # Server-priced Paystack TEST initialization
    │       ├── payments/paystack/callback/ # Server-side Paystack verify + atomic order creation
    │       └── webhooks/paystack/    # HMAC-SHA512 verified Paystack webhook
    ├── components/                   # ui/, layout/, product/, cart/, account/, checkout/, editorial/
    ├── features/                     # auth/, cart/, wishlist/, products/
    ├── services/                     # product-service.ts, checkout-service.ts
    ├── lib/
    │   ├── db/                       # Interfaces + Supabase repositories + offline fallback
    │   ├── auth/                     # Server session & RBAC guards
    │   ├── payments/                 # PaymentGateway interface + Paystack TEST adapter
    │   ├── email/                    # EmailProvider interface + Resend HTML receipt adapter
    │   ├── validation/               # Zod schemas
    │   └── utils/                    # cn, NGN/kobo currency helpers, slugs
    ├── config/                       # tokens.ts, fonts.ts, site.ts, navigation.ts, shipping.ts, env.ts
    ├── hooks/                        # useAuth, useCart, useWishlist
    ├── styles/                       # tokens.css (single source of truth), globals.css
    └── types/                        # Shared TypeScript contracts
```

---

## Phased Roadmap

- [x] **Phase 1 — Design Tokens & Layout**
- [x] **Phase 2 — Storefront**
- [x] **Phase 3 — Auth, Cart & Checkout** (Supabase DB queries + seed, Email/Google Auth + verification + reset, guest cart/wishlist merge, Customer Dashboard, Paystack TEST NGN server verify + HMAC webhook, atomic stock decrement, Resend email receipts)
- [ ] **Phase 4 — Role-Protected Admin (`/admin`)**
- [ ] **Phase 5 — Personalisation**
- [ ] **Phase 6 — Performance & Accessibility Pass**
