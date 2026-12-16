-- =============================================================================
-- Afrilo Migration 0002: Synced Customer Carts, Pending Checkouts & Atomic Order
-- Finalization (Row-Locked Stock Decrement — Zero Overselling)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Synced Cart Items (Customer-owned via RLS)
-- -----------------------------------------------------------------------------
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, variant_id)
);

alter table public.cart_items enable row level security;

create policy "Customers manage own cart items"
  on public.cart_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- 2. Pending Checkouts (Server-only snapshot before Paystack payment verifies)
-- Orders are NEVER created until Paystack verification/webhook confirms payment.
-- -----------------------------------------------------------------------------
create table if not exists public.pending_checkouts (
  reference text primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  email text not null,
  delivery_method text not null check (delivery_method in ('lagos', 'nationwide', 'international')),
  subtotal_ngn integer not null check (subtotal_ngn >= 0),
  shipping_ngn integer not null check (shipping_ngn >= 0),
  total_ngn integer not null check (total_ngn >= 0),
  shipping_address jsonb not null,
  items jsonb not null,
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed')),
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.pending_checkouts enable row level security;

create policy "Customers read own pending checkouts"
  on public.pending_checkouts for select
  using (auth.uid() = user_id or public.is_admin());

-- Writes to pending_checkouts happen strictly via server service-role routes.

-- Add delivery_method and email_sent_at columns onto orders safely
alter table public.orders
  add column if not exists delivery_method text not null default 'lagos',
  add column if not exists email_sent_at timestamptz;

-- -----------------------------------------------------------------------------
-- 3. Atomic Payment Finalization RPC (Prevents Overselling & Duplicate Orders)
-- Called ONLY by trusted server routes after Paystack server-side verification
-- or verified HMAC-SHA512 webhook.
-- -----------------------------------------------------------------------------
create or replace function public.finalize_paid_order(
  p_reference text,
  p_verified_amount_ngn integer
)
returns table (
  order_id uuid,
  order_number text,
  already_processed boolean
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_checkout public.pending_checkouts%rowtype;
  v_existing_order public.orders%rowtype;
  v_item jsonb;
  v_variant_id uuid;
  v_qty integer;
  v_current_stock integer;
  v_new_order_id uuid;
  v_new_order_number text;
begin
  -- Lock the pending checkout row first to serialize concurrent callback + webhook
  select * into v_checkout
  from public.pending_checkouts
  where reference = p_reference
  for update;

  if not found then
    raise exception 'CHECKOUT_NOT_FOUND: No pending checkout for reference %', p_reference;
  end if;

  -- Idempotency check: if already converted into an order, return existing order
  select * into v_existing_order
  from public.orders
  where payment_reference = p_reference;

  if found then
    return query select v_existing_order.id, v_existing_order.order_number, true;
    return;
  end if;

  -- Verify exact paid amount matches server-calculated total
  if p_verified_amount_ngn < v_checkout.total_ngn then
    raise exception 'AMOUNT_MISMATCH: Paid % is less than expected %', p_verified_amount_ngn, v_checkout.total_ngn;
  end if;

  -- Lock every product_variant row in deterministic order to avoid deadlocks and overselling
  for v_item in
    select value
    from jsonb_array_elements(v_checkout.items) as elem(value)
    order by (value ->> 'variantId')
  loop
    v_variant_id := (v_item ->> 'variantId')::uuid;
    v_qty := (v_item ->> 'quantity')::integer;

    select stock into v_current_stock
    from public.product_variants
    where id = v_variant_id
    for update;

    if not found then
      raise exception 'VARIANT_NOT_FOUND: Variant % no longer exists', v_variant_id;
    end if;

    if v_current_stock < v_qty then
      raise exception 'INSUFFICIENT_STOCK: Variant % has % left, requested %', v_variant_id, v_current_stock, v_qty;
    end if;

    update public.product_variants
    set stock = stock - v_qty
    where id = v_variant_id;
  end loop;

  v_new_order_number := 'AFR-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.orders (
    order_number,
    user_id,
    status,
    subtotal_ngn,
    shipping_ngn,
    total_ngn,
    currency,
    payment_provider,
    payment_reference,
    delivery_method,
    shipping_address
  ) values (
    v_new_order_number,
    v_checkout.user_id,
    'processing',
    v_checkout.subtotal_ngn,
    v_checkout.shipping_ngn,
    v_checkout.total_ngn,
    'NGN',
    'paystack',
    p_reference,
    v_checkout.delivery_method,
    v_checkout.shipping_address
  )
  returning id into v_new_order_id;

  insert into public.order_items (
    order_id,
    product_id,
    variant_id,
    title,
    size,
    color,
    image_url,
    unit_price_ngn,
    quantity
  )
  select
    v_new_order_id,
    (elem ->> 'productId')::uuid,
    (elem ->> 'variantId')::uuid,
    elem ->> 'title',
    elem ->> 'size',
    elem ->> 'color',
    coalesce(elem ->> 'imageUrl', ''),
    (elem ->> 'unitPriceNgn')::integer,
    (elem ->> 'quantity')::integer
  from jsonb_array_elements(v_checkout.items) as elem;

  update public.pending_checkouts
  set status = 'completed',
      order_id = v_new_order_id,
      updated_at = now()
  where reference = p_reference;

  -- Clear the customer's synced cart once the order is confirmed
  delete from public.cart_items where user_id = v_checkout.user_id;

  return query select v_new_order_id, v_new_order_number, false;
end;
$$;
