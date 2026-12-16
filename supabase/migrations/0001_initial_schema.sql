-- =============================================================================
-- Afrilo Initial Postgres Schema & Row Level Security (RLS) Policies
-- =============================================================================
-- Security guarantees:
--   1. RLS is enabled on EVERY table.
--   2. Public visitors can ONLY read visible catalog items (products, variants,
--      categories, collections).
--   3. Authenticated customers can ONLY read/write their own profile (without
--      modifying `role`), saved addresses, wishlists, interaction events, and
--      their own orders/order items.
--   4. ONLY admins (`public.is_admin()`) can create/update/delete products,
--      variants, categories, collections, upload product images, or update
--      order statuses.
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. Profiles & RBAC helper
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Automatically create a 'customer' profile when a new Supabase Auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Profiles RLS
create policy "Customers read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Customers update own profile without changing role"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

create policy "Admins manage all profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 2. Saved Addresses (Customer-owned)
-- -----------------------------------------------------------------------------
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  label text not null default 'Home',
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  country text not null default 'Nigeria',
  postal_code text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.addresses enable row level security;

create policy "Customers manage own addresses"
  on public.addresses for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Admins read addresses"
  on public.addresses for select
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 3. Categories & Collections (Public read, Admin-only write)
-- -----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  hero_image_url text not null default '',
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.collections enable row level security;

create policy "Public read categories"
  on public.categories for select
  using (true);

create policy "Admins write categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read collections"
  on public.collections for select
  using (true);

create policy "Admins write collections"
  on public.collections for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 4. Products & Variants (Public read when visible, Admin-only write)
-- -----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  care_instructions text,
  textile text not null default 'adire' check (textile in ('adire', 'mudcloth', 'batik', 'woven')),
  category_id uuid references public.categories (id) on delete set null,
  collection_id uuid references public.collections (id) on delete set null,
  price_ngn integer not null check (price_ngn >= 0),
  compare_at_price_ngn integer check (compare_at_price_ngn is null or compare_at_price_ngn >= 0),
  images jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_new_arrival boolean not null default false,
  is_hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  size text not null,
  color text not null,
  color_hex text not null default '#7C031D',
  sku text not null unique,
  stock integer not null default 0 check (stock >= 0),
  price_override_ngn integer check (price_override_ngn is null or price_override_ngn >= 0),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.product_variants enable row level security;

create policy "Public read visible products"
  on public.products for select
  using (is_hidden = false or public.is_admin());

create policy "Admins write products"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public read variants of visible products"
  on public.product_variants for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.products p
      where p.id = product_variants.product_id
        and p.is_hidden = false
    )
  );

create policy "Admins write product variants"
  on public.product_variants for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 5. Wishlists (Customer-owned)
-- -----------------------------------------------------------------------------
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

alter table public.wishlists enable row level security;

create policy "Customers manage own wishlist"
  on public.wishlists for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 6. Orders & Order Items (Customers read own; Admins manage all)
-- -----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid not null references public.profiles (id) on delete restrict,
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal_ngn integer not null check (subtotal_ngn >= 0),
  shipping_ngn integer not null default 0 check (shipping_ngn >= 0),
  total_ngn integer not null check (total_ngn >= 0),
  currency text not null default 'NGN',
  payment_provider text not null default 'paystack',
  payment_reference text unique,
  shipping_address jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  variant_id uuid references public.product_variants (id) on delete set null,
  title text not null,
  size text not null,
  color text not null,
  image_url text not null default '',
  unit_price_ngn integer not null check (unit_price_ngn >= 0),
  quantity integer not null check (quantity > 0)
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Customers can read only their own orders; writes happen via verified server checkout or admin
create policy "Customers read own orders"
  on public.orders for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Admins write orders"
  on public.orders for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Customers read own order items"
  on public.order_items for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.user_id = auth.uid()
    )
  );

create policy "Admins write order items"
  on public.order_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 7. User Events for Personalisation (Phase 5)
-- -----------------------------------------------------------------------------
create table if not exists public.user_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  event_type text not null check (event_type in ('view', 'wishlist', 'add_to_cart', 'purchase')),
  category_slug text,
  size text,
  color text,
  created_at timestamptz not null default now()
);

create index if not exists idx_user_events_user_created
  on public.user_events (user_id, created_at desc);

alter table public.user_events enable row level security;

create policy "Customers read and insert own events"
  on public.user_events for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Customers insert own events"
  on public.user_events for insert
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 8. Storage Bucket for Admin Product Images
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Admins upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and public.is_admin());

create policy "Admins update product images"
  on storage.objects for update
  using (bucket_id = 'product-images' and public.is_admin());

create policy "Admins delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());
