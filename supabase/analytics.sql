-- Run this once in the Supabase SQL editor (Project -> SQL Editor -> New query).
-- Creates a simple, non-sensitive site_visits log used to power the Telegram
-- /stats command (see api/telegram-bot.ts). Each row is just a timestamp,
-- a source ("direct" | "telegram") and a path — no personal data at all.

create table if not exists public.site_visits (
    id uuid primary key default gen_random_uuid(),
    created_at timestamptz not null default now(),
    source text not null default 'direct',
    path text not null default '/'
);

alter table public.site_visits enable row level security;

drop policy if exists "Public can insert visits" on public.site_visits;
create policy "Public can insert visits"
    on public.site_visits for insert
    to anon, authenticated
    with check (true);

drop policy if exists "Public can read visits" on public.site_visits;
create policy "Public can read visits"
    on public.site_visits for select
    to anon, authenticated
    using (true);

create index if not exists site_visits_created_at_idx on public.site_visits (created_at desc);
create index if not exists site_visits_source_idx on public.site_visits (source);
