-- Enable Row Level Security for Supabase tables

alter table if exists profiles enable row level security;
alter table if exists user_roles enable row level security;
alter table if exists sessions enable row level security;
alter table if exists devices enable row level security;
alter table if exists rooms enable row level security;
alter table if exists room_members enable row level security;
alter table if exists room_seats enable row level security;
alter table if exists wallets enable row level security;
alter table if exists wallet_transactions enable row level security;
alter table if exists families enable row level security;
alter table if exists family_members enable row level security;
alter table if exists cp_relationships enable row level security;
alter table if exists vip_memberships enable row level security;
alter table if exists vip_ids enable row level security;
alter table if exists vip_marketplace enable row level security;
alter table if exists auctions enable row level security;
alter table if exists auction_bids enable row level security;
alter table if exists gift_store enable row level security;
alter table if exists gift_transactions enable row level security;
alter table if exists notifications enable row level security;
alter table if exists events enable row level security;
alter table if exists banners enable row level security;
alter table if exists tasks enable row level security;
alter table if exists task_progress enable row level security;
alter table if exists search_history enable row level security;
alter table if exists search_analytics enable row level security;
alter table if exists reports enable row level security;
alter table if exists audit_logs enable row level security;
alter table if exists salary_rules enable row level security;
alter table if exists commission_rules enable row level security;
alter table if exists settings enable row level security;

-- Policy examples for user-owned resources
create policy if not exists "profiles_select_own" on profiles
  for select using (auth.uid() = user_id);

create policy if not exists "profiles_update_own" on profiles
  for update using (auth.uid() = user_id);

create policy if not exists "profiles_insert_own" on profiles
  for insert with check (auth.uid() = user_id);

create policy if not exists "wallets_select_own" on wallets
  for select using (auth.uid() = user_id);

create policy if not exists "wallet_transactions_select_own" on wallet_transactions
  for select using (auth.uid() = user_id);

create policy if not exists "notifications_select_own" on notifications
  for select using (auth.uid() = user_id);

create policy if not exists "tasks_select_own" on tasks
  for select using (auth.uid() = assigned_to or auth.role() = 'owner' or auth.role() = 'admin' or auth.role() = 'manager');

create policy if not exists "task_progress_select_own" on task_progress
  for select using (auth.uid() = user_id);

create policy if not exists "reports_insert" on reports
  for insert with check (auth.uid() = reporter_id);

create policy if not exists "audit_logs_select_admin" on audit_logs
  for select using (auth.role() = 'owner' or auth.role() = 'super-admin' or auth.role() = 'admin');

create policy if not exists "roles_select" on roles
  for select using (true);

create policy if not exists "user_roles_select_own" on user_roles
  for select using (auth.uid() = user_id or auth.role() = 'owner' or auth.role() = 'super-admin');

create policy if not exists "users_select_self" on users
  for select using (auth.uid() = id);
