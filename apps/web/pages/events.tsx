import { useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { supabase } from '../lib/supabase';

type EventRow = {
  id: string;
  title: string;
  type: string;
  status: string;
  start_time: string;
  end_time: string;
  reward_pool: number;
  participant_count: number;
  created_at: string;
  description: string;
};

const typeColors: Record<string, string> = {
  season: 'badge-gold',
  festival: 'badge-orange',
  tournament: 'badge-purple',
  lucky_draw: 'badge-glow',
  vip: 'badge-gold',
  daily: 'badge-blue',
};

const statusColors: Record<string, string> = {
  active: 'badge-green',
  upcoming: 'badge-blue',
  ended: 'bg-white/10 text-slate-500',
  draft: 'bg-white/10 text-slate-400',
};

const EVENT_TYPES = ['Season', 'Festival', 'Tournament', 'Lucky Draw', 'VIP', 'Daily'];
const FILTERS = ['All', 'Active', 'Upcoming', 'Ended', 'Draft'];

export default function Events() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', type: 'Season', description: '' });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (!mounted) return;
      if (!error) setEvents((data ?? []) as EventRow[]);
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'All') return events;
    return events.filter((e) => e.status?.toLowerCase() === filter.toLowerCase());
  }, [events, filter]);

  const counts = useMemo(() => ({
    active: events.filter((e) => e.status === 'active').length,
    upcoming: events.filter((e) => e.status === 'upcoming').length,
    total: events.length,
  }), [events]);

  return (
    <AdminShell title="Events Center" description="Create and manage season events, tournaments, lucky draws, and campaigns.">
      <div className="space-y-4">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Events', value: counts.total, color: '#a855f7' },
            { label: 'Active Now', value: counts.active, color: '#22c55e' },
            { label: 'Upcoming', value: counts.upcoming, color: '#3b82f6' },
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
          <div className="flex flex-wrap items-center justify-between gap-3">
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
            <button
              onClick={() => setShowCreate(!showCreate)}
              className="btn-gold text-xs px-4 py-2"
            >
              + Create Event
            </button>
          </div>
        </div>

        {/* Create form */}
        {showCreate && (
          <div
            className="rounded-3xl border border-voxora-gold/20 p-6 animate-slide-up"
            style={{ background: 'linear-gradient(135deg, rgba(244,196,48,0.06) 0%, rgba(255,255,255,0.02) 100%)' }}
          >
            <p className="section-label mb-4">New Event</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-slate-400">Event Title</label>
                <input
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  placeholder="e.g. Summer Glow Season"
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-400">Event Type</label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                  className="input-field"
                >
                  {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-slate-400">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  placeholder="Event description and rules…"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="btn-gold text-xs px-5 py-2">Create Event</button>
              <button onClick={() => setShowCreate(false)} className="btn-ghost text-xs px-5 py-2">Cancel</button>
            </div>
          </div>
        )}

        {/* Events grid */}
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-44 rounded-3xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/8 p-12 text-center text-slate-500">
            No events found. Create your first event above.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="group rounded-3xl border border-white/8 p-5 transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-white truncate">{event.title ?? 'Untitled Event'}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{event.description ?? 'No description'}</p>
                  </div>
                  <span className={`badge text-xs shrink-0 ${statusColors[event.status] ?? 'bg-white/10 text-slate-400'}`}>
                    {event.status ?? 'draft'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`badge text-xs ${typeColors[event.type?.toLowerCase().replace(' ', '_')] ?? 'badge-blue'}`}>
                    {event.type ?? 'general'}
                  </span>
                  {(event.participant_count ?? 0) > 0 && (
                    <span className="badge bg-white/8 text-slate-400 text-xs">
                      {event.participant_count} participants
                    </span>
                  )}
                  {(event.reward_pool ?? 0) > 0 && (
                    <span className="badge badge-gold text-xs">
                      {event.reward_pool.toLocaleString()} coins
                    </span>
                  )}
                </div>

                {event.start_time && (
                  <p className="text-xs text-slate-500 mb-4">
                    {new Date(event.start_time).toLocaleDateString()} →{' '}
                    {event.end_time ? new Date(event.end_time).toLocaleDateString() : 'Ongoing'}
                  </p>
                )}

                <div className="flex gap-2">
                  <button className="flex-1 rounded-2xl border border-white/8 bg-white/3 py-2 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                    Manage
                  </button>
                  <button className="flex-1 rounded-2xl border border-white/8 bg-white/3 py-2 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                    Analytics
                  </button>
                  <button className="rounded-2xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10">
                    End
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
