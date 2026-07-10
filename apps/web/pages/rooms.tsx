import { useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { supabase } from '../lib/supabase';

type RoomRow = {
  id: string;
  title: string;
  host_id: string;
  room_type: string;
  capacity: number;
  is_private: boolean;
  password_protected: boolean;
  status: string;
  created_at: string;
  member_count: number;
};

const statusStyles: Record<string, { badge: string; dot: string }> = {
  live: { badge: 'badge-green', dot: 'bg-green-400 animate-pulse' },
  idle: { badge: 'bg-white/10 text-slate-400', dot: 'bg-slate-600' },
  closed: { badge: 'badge-red', dot: 'bg-red-400' },
};

const typeColors: Record<string, string> = {
  public: 'badge-blue',
  private: 'badge-purple',
  vip: 'badge-gold',
  event: 'badge-orange',
};

const FILTERS = ['All', 'Live', 'Idle', 'Closed', 'Private', 'VIP'];

export default function Rooms() {
  const [rooms, setRooms] = useState<RoomRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'table'>('grid');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (!mounted) return;
      if (!error) setRooms((data ?? []) as RoomRow[]);
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    return rooms.filter((r) => {
      const matchSearch = !search || r.title?.toLowerCase().includes(search.toLowerCase());
      const matchFilter =
        filter === 'All' ||
        (filter === 'Live' && r.status === 'live') ||
        (filter === 'Idle' && r.status === 'idle') ||
        (filter === 'Closed' && r.status === 'closed') ||
        (filter === 'Private' && r.is_private) ||
        (filter === 'VIP' && r.room_type === 'vip');
      return matchSearch && matchFilter;
    });
  }, [rooms, filter, search]);

  const liveCount = rooms.filter((r) => r.status === 'live').length;
  const totalListeners = rooms.reduce((sum, r) => sum + (r.member_count ?? 0), 0);

  return (
    <AdminShell title="Room Management" description="Monitor live rooms, manage seats, and control host operations.">
      <div className="space-y-4">
        {/* Stats row */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Rooms', value: rooms.length, color: '#49f0e6' },
            { label: 'Live Now', value: liveCount, color: '#22c55e' },
            { label: 'Total Listeners', value: totalListeners.toLocaleString(), color: '#f4c430' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-white/8 p-4"
              style={{ background: `linear-gradient(135deg, ${s.color}08 0%, rgba(255,255,255,0.02) 100%)` }}
            >
              <p className="section-label">{s.label}</p>
              <p className="mt-2 text-2xl font-bold" style={{ color: s.color }}>{loading ? '—' : s.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div
          className="rounded-3xl border border-white/8 p-4"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search rooms…"
              className="input-field max-w-xs"
            />
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    filter === f
                      ? 'bg-voxora-gold/15 text-voxora-gold border border-voxora-gold/30'
                      : 'border border-white/8 text-slate-400 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="ml-auto flex gap-2">
              <button
                onClick={() => setView('grid')}
                className={`rounded-xl px-3 py-1.5 text-xs transition ${view === 'grid' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                ⊞ Grid
              </button>
              <button
                onClick={() => setView('table')}
                className={`rounded-xl px-3 py-1.5 text-xs transition ${view === 'table' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
              >
                ≡ Table
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton h-48 rounded-3xl" />
            ))}
          </div>
        ) : view === 'grid' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((room) => {
              const s = statusStyles[room.status] ?? statusStyles.idle;
              const occupancy = room.capacity > 0 ? Math.round(((room.member_count ?? 0) / room.capacity) * 100) : 0;
              return (
                <div
                  key={room.id}
                  className="group rounded-3xl border border-white/8 p-5 transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">{room.title ?? 'Untitled Room'}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Host: {room.host_id?.slice(0, 8) ?? '—'}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className={`h-2 w-2 rounded-full ${s.dot}`} />
                      <span className={`badge text-xs ${s.badge}`}>{room.status ?? 'idle'}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-400 mb-4">
                    <div className="flex justify-between">
                      <span>Type</span>
                      <span className={`badge text-xs ${typeColors[room.room_type] ?? 'bg-white/10 text-slate-400'}`}>
                        {room.room_type ?? 'public'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Listeners</span>
                      <span className="text-white font-medium">{room.member_count ?? 0} / {room.capacity ?? 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Privacy</span>
                      <span>{room.is_private ? '🔒 Private' : '🌐 Public'}</span>
                    </div>
                  </div>

                  {/* Occupancy bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-slate-600 mb-1">
                      <span>Occupancy</span>
                      <span>{occupancy}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${occupancy}%`,
                          background: occupancy > 80 ? '#ef4444' : occupancy > 50 ? '#f4c430' : '#22c55e',
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 rounded-2xl border border-white/8 bg-white/3 py-2 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                      Open
                    </button>
                    <button className="flex-1 rounded-2xl border border-white/8 bg-white/3 py-2 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                      Manage
                    </button>
                    <button className="rounded-2xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10">
                      Close
                    </button>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-full rounded-3xl border border-white/8 p-12 text-center text-slate-500">
                No rooms found
              </div>
            )}
          </div>
        ) : (
          <div
            className="rounded-3xl border border-white/8 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
          >
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr className="border-b border-white/5">
                    <th>Room</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Listeners</th>
                    <th>Capacity</th>
                    <th>Privacy</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((room) => {
                    const s = statusStyles[room.status] ?? statusStyles.idle;
                    return (
                      <tr key={room.id}>
                        <td>
                          <p className="font-medium text-white">{room.title ?? 'Untitled'}</p>
                          <p className="text-xs text-slate-500">{room.host_id?.slice(0, 8)}</p>
                        </td>
                        <td>
                          <span className={`badge text-xs ${typeColors[room.room_type] ?? 'bg-white/10 text-slate-400'}`}>
                            {room.room_type ?? 'public'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge text-xs ${s.badge}`}>{room.status ?? 'idle'}</span>
                        </td>
                        <td className="text-slate-300">{room.member_count ?? 0}</td>
                        <td className="text-slate-300">{room.capacity ?? 0}</td>
                        <td className="text-slate-400">{room.is_private ? 'Private' : 'Public'}</td>
                        <td>
                          <div className="flex gap-1.5">
                            <button className="rounded-xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/8">Open</button>
                            <button className="rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs text-red-400 transition hover:bg-red-500/10">Close</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
