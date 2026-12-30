-- NBAHURTING OFFICIAL database schema
create extension if not exists pgcrypto;

create table if not exists public.games (
  slug text primary key,
  name text not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  game text not null references public.games(slug),
  name text not null,
  price_paise bigint not null check (price_paise > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  available boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.topup_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null default ('NBAH-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,12))),
  user_id uuid not null references auth.users(id),
  product_id text not null references public.products(id),
  game text not null references public.games(slug),
  player_id text not null,
  server_id text,
  amount_paise bigint not null check (amount_paise > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  status text not null default 'pending_payment' check (status in ('pending_payment','verifying','queued_manual','processing','delivered','failed','refunded')),
  idempotency_key text not null,
  supplier_order_id text,
  supplier_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id,idempotency_key)
);

create table if not exists public.topup_payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.topup_orders(id),
  utr text not null unique,
  status text not null default 'verifying' check (status in ('verifying','approved','rejected')),
  submitted_at timestamptz not null default now(),
  verified_at timestamptz,
  verified_by uuid references auth.users(id)
);

create table if not exists public.topup_fulfillment_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.topup_orders(id),
  event_type text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists topup_orders_user_created_idx on public.topup_orders(user_id,created_at desc);
create index if not exists topup_orders_status_idx on public.topup_orders(status);
create index if not exists topup_payments_order_idx on public.topup_payments(order_id);

-- RLS: customer browser can read own orders and payment records only.
alter table public.games enable row level security;
alter table public.products enable row level security;
alter table public.topup_orders enable row level security;
alter table public.topup_payments enable row level security;
alter table public.topup_fulfillment_events enable row level security;

create policy "public can read enabled games" on public.games
for select to anon, authenticated using (enabled = true);

create policy "public can read available products" on public.products
for select to anon, authenticated using (available = true);

create policy "customers read own orders" on public.topup_orders
for select to authenticated using (auth.uid() = user_id);

create policy "customers read payments for own orders" on public.topup_payments
for select to authenticated using (
  exists(select 1 from public.topup_orders o where o.id = order_id and o.user_id = auth.uid())
);

create policy "customers read events for own orders" on public.topup_fulfillment_events
for select to authenticated using (
  exists(select 1 from public.topup_orders o where o.id = order_id and o.user_id = auth.uid())
);

-- No browser insert/update policies on orders/payments: server routes use service role after auth checks.
-- Seed game catalogue. Packages must be added by the store owner with verified prices.
insert into public.games(slug,name) values
('mobile-legends','Mobile Legends'),
('free-fire','Free Fire'),
('bgmi','BGMI'),
('clash-of-clans','Clash of Clans')
on conflict (slug) do nothing;
