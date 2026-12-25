begin;
create table public.expense_transactions (
  owner uuid primary key references auth.users(id) on delete cascade,
  entries jsonb not null check (jsonb_typeof(entries) = 'array'),
  revision uuid not null
);
alter table public.expense_transactions enable row level security;
revoke all on public.expense_transactions from public, anon, authenticated;
grant select, insert, update on public.expense_transactions to authenticated;
create policy own_expenses on public.expense_transactions for all to authenticated
  using ((select auth.uid()) = owner)
  with check ((select auth.uid()) = owner);
commit;
