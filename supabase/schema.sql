-- Supabase SQL Editor에서 한 번 실행합니다.
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null check (char_length(trim(title)) between 1 and 120),
  author text not null default '' check (char_length(author) <= 100),
  status text not null default 'reading' check (status in ('reading', 'finished', 'wishlist')),
  rating integer not null default 0 check (rating between 0 and 5),
  note text not null default '' check (char_length(note) <= 3000),
  started_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.books enable row level security;
grant select, insert, update, delete on public.books to authenticated;
create policy "Users can view their own books" on public.books for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own books" on public.books for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own books" on public.books for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own books" on public.books for delete to authenticated using ((select auth.uid()) = user_id);

create index if not exists books_user_created_idx on public.books (user_id, created_at desc);
