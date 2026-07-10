import { useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { supabase } from '../lib/supabase';

type UserRow = {
  id: string;
  username: string;
  email: string;
  role: string;
  country: string;
  status: string;
  created_at: string;
  coins: number;
  vip_level: number;
};

const roleColors: Record<string, string> = {
  owner: 'badge-gold',
  manager: 'badge-purple',
  'super-admin': 'badge-glow',
  admin: 'badge-blue',
  host: 'badge-orange',
  member: 'bg-white/10 text-slate-400',
};

const statusColors: Record<string, string> = {
  active: 'badge-green',
  banned: 'badge-red',
  suspended: 'badge-orange',
  inactive: 'bg-white/10 text-slate-500',
};

const FILTERS = ['All', 'Active', 'Banned', 'Suspended', 'VIP'];
const ROLES = ['All Roles', 'owner', 'manager', 'super-admin', 'admin', 'host', 'member'];

export default function Users() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, email, role, country, status, created_at, coins, vip_level')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!mounted) return;
      if (!error) setUsers((data ?? []) as UserRow[]);
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        !search ||
        u.username?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase()) ||
        u.id?.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        statusFilter === 'All' ||
        (statusFilter === 'VIP' ? (u.vip_level ?? 0) > 0 : u.status?.toLowerCase() === statusFilter.toLowerCase());
      const matchRole = roleFilter === 'All Roles' || u.role === roleFilter;
      return matchSearch && matchStatus && matchRole;
    });
  }, [users, search, statusFilter, roleFilter]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === paginated.length) setSelected(new Set());
    else setSelected(new Set(paginated.map((u) => u.id)));
  };

  return (
    <AdminShell title="User Management" description="Search, review, and control all platform users.">
      <div className="space-y-4">
        {/* Toolbar */}
        <div
          className="rounded-3xl border border-white/8 p-4"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 gap-3">
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search by name, email, or ID…"
                className="input-field max-w-xs"
              />
              <select
                value={roleFilter}
                onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
                className="input-field max-w-[140px]"
              >
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              {selected.size > 0 && (
                <>
                  <button className="btn-danger text-xs px-3 py-2">Ban {selected.size}</button>
                  <button className="btn-ghost text-xs px-3 py-2">Export</button>
                </>
              )}
              <button className="btn-gold text-xs px-4 py-2">+ New User</button>
            </div>
          </div>

          {/* Status filters */}
          <div className="mt-3 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => { setStatusFilter(f); setPage(1); }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  statusFilter === f
                    ? 'bg-voxora-gold/15 text-voxora-gold border border-voxora-gold/30'
                    : 'border border-white/8 text-slate-400 hover:text-white hover:border-white/15'
                }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto text-xs text-slate-500 self-center">
              {filtered.length} users
            </span>
          </div>
        </div>

        {/* Table */}
        <div
          className="rounded-3xl border border-white/8 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="skeleton h-12 w-full" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="w-10">
                      <input
                        type="checkbox"
                        checked={selected.size === paginated.length && paginated.length > 0}
                        onChange={toggleAll}
                        className="rounded"
                      />
                    </th>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Country</th>
                    <th>VIP</th>
                    <th>Coins</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-12 text-center text-slate-500">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    paginated.map((user) => (
                      <tr key={user.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selected.has(user.id)}
                            onChange={() => toggleSelect(user.id)}
                            className="rounded"
                          />
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 shrink-0 rounded-full bg-voxora-gold/10 ring-1 ring-white/10 flex items-center justify-center text-xs font-bold text-voxora-gold">
                              {(user.username ?? user.email ?? 'U')[0].toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-white text-sm">{user.username ?? '—'}</p>
                              <p className="text-xs text-slate-500">{user.email ?? user.id.slice(0, 12)}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge text-xs ${roleColors[user.role] ?? 'bg-white/10 text-slate-400'}`}>
                            {user.role ?? 'member'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge text-xs ${statusColors[user.status] ?? 'bg-white/10 text-slate-400'}`}>
                            {user.status ?? 'active'}
                          </span>
                        </td>
                        <td className="text-slate-400">{user.country ?? '—'}</td>
                        <td>
                          {(user.vip_level ?? 0) > 0 ? (
                            <span className="badge badge-gold text-xs">VIP {user.vip_level}</span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>
                        <td className="text-slate-300">{(user.coins ?? 0).toLocaleString()}</td>
                        <td className="text-slate-500 text-xs">
                          {user.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
                        </td>
                        <td>
                          <div className="flex gap-1.5">
                            <button className="rounded-xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                              View
                            </button>
                            <button className="rounded-xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                              Edit
                            </button>
                            <button className="rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs text-red-400 transition hover:bg-red-500/10">
                              Ban
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-white/5 px-6 py-4">
              <p className="text-xs text-slate-500">
                Page {page} of {totalPages} · {filtered.length} results
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
