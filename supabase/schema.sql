create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  movie_id bigint not null,
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  content text not null,
  rating int not null check (rating between 1 and 10),
  contains_spoiler boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists reviews_movie_id_idx on public.reviews (movie_id);
create index if not exists reviews_user_id_idx on public.reviews (user_id);
create unique index if not exists reviews_movie_user_unique_idx on public.reviews (movie_id, user_id);

alter table public.profiles enable row level security;
alter table public.reviews enable row level security;

create policy "profiles are viewable by everyone"
on public.profiles
for select
to public
using (true);

create policy "users can insert their own profile"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

create policy "users can update their own profile"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "reviews are viewable by everyone"
on public.reviews
for select
to public
using (true);

create policy "users can insert their own reviews"
on public.reviews
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "users can update their own reviews"
on public.reviews
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "users can delete their own reviews"
on public.reviews
for delete
to authenticated
using (auth.uid() = user_id);
