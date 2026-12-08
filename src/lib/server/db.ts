import "server-only";
import postgres from "postgres";
import { earlyBird } from "@/config/business";
import { env } from "./config";

export type Sql = postgres.Sql;

export const EARLY_BIRD_PROMO_ID = "early-bird-winter-2027";

/**
 * Orders schema. Idempotent: safe to run on every cold start.
 * Money is stored in cents. Card details are never stored: Stripe holds them.
 */
export const schema = `
create table if not exists promotions (
  id text primary key,
  cap integer not null check (cap >= 0)
);

create table if not exists orders (
  id uuid primary key,
  ref text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  kind text not null check (kind in ('one_off', 'subscription')),
  product_id text not null,
  m3 integer not null check (m3 > 0),
  early_bird boolean not null default false,
  unit_amount_cents integer not null check (unit_amount_cents > 0),
  deliveries integer not null check (deliveries > 0),
  total_cents integer not null check (total_cents > 0),
  status text not null check (status in ('pending', 'paid', 'active', 'expired', 'failed', 'cancelled', 'refunded', 'completed')),
  reservation_expires_at timestamptz,
  delivery_period text,
  name text not null,
  email text not null,
  phone text not null,
  address text not null,
  suburb text not null,
  postcode text not null,
  access_notes text not null default '',
  early_bird_ack_at timestamptz,
  terms_ack_at timestamptz,
  stripe_session_id text unique,
  stripe_payment_intent text,
  stripe_customer_id text,
  stripe_subscription_id text,
  subscription_invoices_paid integer not null default 0,
  subscription_ends_at timestamptz,
  payment_issue boolean not null default false,
  paid_at timestamptz,
  cancelled_at timestamptz,
  refunded_at timestamptz,
  confirmation_sent_at timestamptz,
  admin_notes text not null default ''
);

create index if not exists orders_early_bird_idx on orders (early_bird, status);
create index if not exists orders_period_idx on orders (delivery_period);
create index if not exists orders_pi_idx on orders (stripe_payment_intent);
create index if not exists orders_sub_idx on orders (stripe_subscription_id);

create table if not exists stripe_events (
  id text primary key,
  type text not null,
  received_at timestamptz not null default now()
);
`;

let client: Sql | null = null;
let ready: Promise<void> | null = null;

export async function ensureSchema(sql: Sql) {
  await sql.unsafe(schema);
  await sql`insert into promotions (id, cap) values (${EARLY_BIRD_PROMO_ID}, ${earlyBird.cap})
            on conflict (id) do update set cap = excluded.cap`;
}

/** Shared connection pool, or null when no database is configured. */
export async function getDb(): Promise<Sql | null> {
  if (!env.databaseUrl) return null;
  client ??= postgres(env.databaseUrl, { max: 5, idle_timeout: 20, prepare: false, onnotice: () => {} });
  ready ??= ensureSchema(client).catch((e) => {
    ready = null;
    throw e;
  });
  await ready;
  return client;
}
