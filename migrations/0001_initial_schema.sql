-- Supabase initial schema for Voxora

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  phone text,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  bio text,
  country text,
  role text not null default 'member',
  is_verified boolean default false not null,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists roles (
  id serial primary key,
  name text unique not null,
  description text not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists user_roles (
  id serial primary key,
  user_id uuid references users(id) on delete cascade,
  role_id int references roles(id) on delete cascade,
  assigned_at timestamp with time zone default now() not null,
  unique(user_id, role_id)
);

create table if not exists sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  device text,
  ip text,
  user_agent text,
  last_active_at timestamp with time zone default now() not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists devices (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  device_type text,
  device_model text,
  os text,
  last_active_at timestamp with time zone default now() not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists rooms (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  host_id uuid references users(id) on delete cascade,
  category text,
  status text not null default 'offline',
  listener_count int default 0 not null,
  speaker_count int default 0 not null,
  started_at timestamp with time zone,
  ended_at timestamp with time zone,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists room_members (
  id serial primary key,
  room_id uuid references rooms(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  joined_at timestamp with time zone default now() not null,
  left_at timestamp with time zone,
  role text default 'listener' not null,
  unique(room_id, user_id)
);

create table if not exists room_seats (
  id serial primary key,
  room_id uuid references rooms(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  seat_number int not null,
  is_speaker boolean default false not null,
  granted_at timestamp with time zone default now() not null,
  unique(room_id, seat_number),
  unique(room_id, user_id)
);

create table if not exists wallets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  balance numeric default 0 not null,
  currency text default 'USD' not null,
  updated_at timestamp with time zone default now() not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists wallet_transactions (
  id uuid primary key default uuid_generate_v4(),
  wallet_id uuid references wallets(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  type text not null,
  amount numeric not null,
  status text not null default 'pending',
  metadata jsonb,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists families (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid references users(id) on delete cascade,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists family_members (
  id serial primary key,
  family_id uuid references families(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  role text default 'member' not null,
  joined_at timestamp with time zone default now() not null,
  unique(family_id, user_id)
);

create table if not exists cp_relationships (
  id serial primary key,
  host_id uuid references users(id) on delete cascade,
  partner_id uuid references users(id) on delete cascade,
  created_at timestamp with time zone default now() not null,
  unique(host_id, partner_id)
);

create table if not exists vip_memberships (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  level text not null,
  starts_at timestamp with time zone default now() not null,
  expires_at timestamp with time zone,
  status text not null default 'active',
  created_at timestamp with time zone default now() not null
);

create table if not exists vip_ids (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  assigned_to uuid references users(id),
  redeemed boolean default false not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists vip_marketplace (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  price numeric not null,
  currency text default 'USD' not null,
  active boolean default true not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists auctions (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  item_id uuid,
  starts_at timestamp with time zone default now() not null,
  ends_at timestamp with time zone not null,
  status text not null default 'active',
  created_at timestamp with time zone default now() not null
);

create table if not exists auction_bids (
  id uuid primary key default uuid_generate_v4(),
  auction_id uuid references auctions(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  amount numeric not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists gift_store (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  image_url text,
  price numeric not null,
  currency text default 'USD' not null,
  active boolean default true not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists gift_transactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  gift_id uuid references gift_store(id) on delete cascade,
  amount numeric not null,
  status text not null default 'completed',
  created_at timestamp with time zone default now() not null
);

create table if not exists notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  title text not null,
  body text not null,
  data jsonb,
  read boolean default false not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  starts_at timestamp with time zone not null,
  ends_at timestamp with time zone,
  status text not null default 'draft',
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists banners (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  image_url text,
  target_url text,
  starts_at timestamp with time zone default now() not null,
  ends_at timestamp with time zone,
  active boolean default true not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists tasks (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  assigned_to uuid references users(id) on delete set null,
  status text not null default 'open',
  priority text default 'medium' not null,
  due_at timestamp with time zone,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists task_progress (
  id uuid primary key default uuid_generate_v4(),
  task_id uuid references tasks(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  progress int default 0 not null,
  note text,
  updated_at timestamp with time zone default now() not null
);

create table if not exists search_history (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  query text not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists search_analytics (
  id uuid primary key default uuid_generate_v4(),
  query text not null,
  result_count int default 0 not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid references users(id) on delete cascade,
  target_user_id uuid references users(id),
  target_room_id uuid references rooms(id),
  reason text not null,
  status text not null default 'open',
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create table if not exists audit_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  action text not null,
  resource text,
  metadata jsonb,
  created_at timestamp with time zone default now() not null
);

create table if not exists salary_rules (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  formula text not null,
  active boolean default true not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists commission_rules (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  rate numeric not null,
  active boolean default true not null,
  created_at timestamp with time zone default now() not null
);

create table if not exists settings (
  id uuid primary key default uuid_generate_v4(),
  key text unique not null,
  value jsonb,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create index if not exists idx_profiles_user_id on profiles(user_id);
create index if not exists idx_user_roles_user_id on user_roles(user_id);
create index if not exists idx_sessions_user_id on sessions(user_id);
create index if not exists idx_rooms_host_id on rooms(host_id);
create index if not exists idx_room_members_room_id on room_members(room_id);
create index if not exists idx_room_members_user_id on room_members(user_id);
create index if not exists idx_wallets_user_id on wallets(user_id);
create index if not exists idx_wallet_transactions_wallet_id on wallet_transactions(wallet_id);
create index if not exists idx_families_owner_id on families(owner_id);
create index if not exists idx_family_members_family_id on family_members(family_id);
create index if not exists idx_vip_memberships_user_id on vip_memberships(user_id);
create index if not exists idx_auction_bids_auction_id on auction_bids(auction_id);
create index if not exists idx_gift_transactions_user_id on gift_transactions(user_id);
create index if not exists idx_notifications_user_id on notifications(user_id);
create index if not exists idx_reports_reporter_id on reports(reporter_id);
create index if not exists idx_audit_logs_user_id on audit_logs(user_id);
create index if not exists idx_search_analytics_query on search_analytics(query);
create index if not exists idx_events_status on events(status);
create index if not exists idx_banners_active on banners(active);
create index if not exists idx_tasks_assigned_to on tasks(assigned_to);
