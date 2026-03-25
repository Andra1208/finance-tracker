-- ============================================================
-- Finance Tracker – Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- INCOME
-- ============================================================
create table if not exists income (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  amount      numeric(12, 2) not null,
  date        date not null,
  source      text not null default 'Other',
  note        text,
  tag         text,
  created_at  timestamptz not null default now()
);

alter table income enable row level security;

create policy "Users can view own income"
  on income for select using (auth.uid() = user_id);

create policy "Users can insert own income"
  on income for insert with check (auth.uid() = user_id);

create policy "Users can update own income"
  on income for update using (auth.uid() = user_id);

create policy "Users can delete own income"
  on income for delete using (auth.uid() = user_id);

-- ============================================================
-- BILLS
-- ============================================================
create table if not exists bills (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  name            text not null,
  amount          numeric(12, 2) not null,
  due_date        date not null,
  category        text not null default 'Other',
  paid            boolean not null default false,
  recurring       boolean not null default false,
  note            text,
  tag             text,
  created_at      timestamptz not null default now()
);

alter table bills enable row level security;

create policy "Users can view own bills"
  on bills for select using (auth.uid() = user_id);

create policy "Users can insert own bills"
  on bills for insert with check (auth.uid() = user_id);

create policy "Users can update own bills"
  on bills for update using (auth.uid() = user_id);

create policy "Users can delete own bills"
  on bills for delete using (auth.uid() = user_id);

-- ============================================================
-- EXPENSES
-- ============================================================
create table if not exists expenses (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  amount      numeric(12, 2) not null,
  date        date not null,
  category    text not null default 'Other',
  note        text,
  tag         text,
  created_at  timestamptz not null default now()
);

alter table expenses enable row level security;

create policy "Users can view own expenses"
  on expenses for select using (auth.uid() = user_id);

create policy "Users can insert own expenses"
  on expenses for insert with check (auth.uid() = user_id);

create policy "Users can update own expenses"
  on expenses for update using (auth.uid() = user_id);

create policy "Users can delete own expenses"
  on expenses for delete using (auth.uid() = user_id);

-- ============================================================
-- LOANS
-- ============================================================
create table if not exists loans (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  name            text not null,
  balance         numeric(12, 2) not null default 0,
  monthly_payment numeric(12, 2) not null default 0,
  paid            boolean not null default false,
  note            text,
  created_at      timestamptz not null default now()
);

alter table loans enable row level security;

create policy "Users can view own loans"
  on loans for select using (auth.uid() = user_id);

create policy "Users can insert own loans"
  on loans for insert with check (auth.uid() = user_id);

create policy "Users can update own loans"
  on loans for update using (auth.uid() = user_id);

create policy "Users can delete own loans"
  on loans for delete using (auth.uid() = user_id);

-- ============================================================
-- SETTINGS
-- ============================================================
create table if not exists settings (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null unique references auth.users(id) on delete cascade,
  monthly_goal  numeric(12, 2) not null default 0,
  dark_mode     boolean not null default false,
  created_at    timestamptz not null default now()
);

alter table settings enable row level security;

create policy "Users can view own settings"
  on settings for select using (auth.uid() = user_id);

create policy "Users can insert own settings"
  on settings for insert with check (auth.uid() = user_id);

create policy "Users can update own settings"
  on settings for update using (auth.uid() = user_id);

-- ============================================================
-- LOAN PAYMENTS (tracks which month each loan was paid)
-- ============================================================
create table if not exists loan_payments (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  loan_id     uuid not null references loans(id) on delete cascade,
  month       text not null,  -- format: YYYY-MM
  paid        boolean not null default false,
  created_at  timestamptz not null default now(),
  unique(loan_id, month)
);

alter table loan_payments enable row level security;

create policy "Users can view own loan_payments"
  on loan_payments for select using (auth.uid() = user_id);

create policy "Users can insert own loan_payments"
  on loan_payments for insert with check (auth.uid() = user_id);

create policy "Users can update own loan_payments"
  on loan_payments for update using (auth.uid() = user_id);

create policy "Users can delete own loan_payments"
  on loan_payments for delete using (auth.uid() = user_id);
