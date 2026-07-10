import { useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { supabase } from '../lib/supabase';

type ReportRow = {
  id: string;
  reporter_id: string;
  reported_id: string;
  type: string;
  reason: string;
  status: string;
  severity: string;
  created_at: string;
  notes: string;
};

const statusStyles: Record<string, string> = {
  open: 'badge-red',
  reviewing: 'badge-orange',
  resolved: 'badge-green',
  dismissed: 'bg-white/10 text-slate-500',
};

const severityStyles: Record<string, string> = {
  critical: 'badge-red',
  high: 'badge-orange',
  medium: 'badge-gold',
  low: 'badge-blue',
};

const typeIcons: Record<string, string> = {
  user: '◎',
  room: '◫',
  content: '◈',
  spam: '◉',
  fraud: '◆',
};

const STATUSES = ['All', 'Open', 'Reviewing', 'Resolved', 'Dismissed'];
const TYPES = ['All Types', 'user', 'room', 'content', 'spam', 'fraud'];

export default function Reports() {
  const [reports, setReports] = useState<ReportRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!mounted) return;
      if (!error) setReports((data ?? []) as ReportRow[]);
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const matchSearch = !search || r.reason?.toLowerCase().includes(search.toLowerCase()) || r.id?.includes(search);
      const matchStatus = statusFilter === 'All' || r.status?.toLowerCase() === statusFilter.toLowerCase();
      const matchType = typeFilter === 'All Types' || r.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [reports, statusFilter, typeFilter, search]);

  const counts = useMemo(() => ({
    open: reports.filter((r) => r.status === 'open').length,
    reviewing: reports.filter((r) => r.status === 'reviewing').length,
    resolved: reports.filter((r) => r.status === 'resolved').length,
  }), [reports]);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AdminShell title="Report Center" description="Review flagged users, rooms, and content. Take moderation actions.">
      <div className="space-y-4">
        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Open Reports', value: counts.open, color: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
            { label: 'Under Review', value: counts.reviewing, color: '#f97316', bg: 'rgba(249,115,22,0.08)' },
            { label: 'Resolved', value: counts.resolved, color: '#22c55e', bg: 'rgba(34,197,94,0.08)' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-white/8 p-4"
              style={{ background: s.bg }}
            >
              <p className="section-label">{s.label}</p>
              <p className="mt-2 text-2xl font-bold" style={{ color: s.color }}>
                {loading ? '—' : s.value}
              </p>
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
              placeholder="Search reports…"
              className="input-field max-w-xs"
            />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input-field max-w-[140px]"
            >
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {selected.size > 0 && (
              <div className="flex gap-2 ml-auto">
                <button className="btn-ghost text-xs px-3 py-2">Resolve {selected.size}</button>
                <button className="btn-ghost text-xs px-3 py-2">Dismiss {selected.size}</button>
              </div>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  statusFilter === s
                    ? 'bg-voxora-gold/15 text-voxora-gold border border-voxora-gold/30'
                    : 'border border-white/8 text-slate-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
            <span className="ml-auto text-xs text-slate-500 self-center">{filtered.length} reports</span>
          </div>
        </div>

        {/* Reports list */}
        <div
          className="rounded-3xl border border-white/8 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-500">No reports found</div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((report) => (
                <div
                  key={report.id}
                  className="flex items-start gap-4 p-5 transition hover:bg-white/2"
                >
                  <input
                    type="checkbox"
                    checked={selected.has(report.id)}
                    onChange={() => toggleSelect(report.id)}
                    className="mt-1 rounded"
                  />
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-sm"
                    style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}
                  >
                    {typeIcons[report.type] ?? '◎'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`badge text-xs ${severityStyles[report.severity] ?? 'badge-blue'}`}>
                        {report.severity ?? 'medium'}
                      </span>
                      <span className={`badge text-xs ${statusStyles[report.status] ?? 'bg-white/10 text-slate-400'}`}>
                        {report.status ?? 'open'}
                      </span>
                      <span className="badge bg-white/8 text-slate-400 text-xs capitalize">{report.type ?? 'user'}</span>
                      <span className="text-xs text-slate-600">
                        {report.created_at ? new Date(report.created_at).toLocaleDateString() : '—'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200">{report.reason ?? 'No reason provided'}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Reporter: {report.reporter_id?.slice(0, 8) ?? '—'} · Target: {report.reported_id?.slice(0, 8) ?? '—'}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button className="rounded-2xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/8 hover:text-white">
                      Review
                    </button>
                    <button className="rounded-2xl border border-green-500/20 bg-green-500/5 px-3 py-1.5 text-xs text-green-400 transition hover:bg-green-500/10">
                      Resolve
                    </button>
                    <button className="rounded-2xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-500 transition hover:bg-white/8">
                      Dismiss
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
