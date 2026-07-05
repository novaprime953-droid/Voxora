import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface MetricState {
  users: number;
  rooms: number;
  reports: number;
  events: number;
}

export function DashboardMetrics() {
  const [metrics, setMetrics] = useState<MetricState>({ users: 0, rooms: 0, reports: 0, events: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const [{ count: usersCount }, { count: roomsCount }, { count: reportsCount }, { count: eventsCount }] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('rooms').select('*', { count: 'exact', head: true }),
        supabase.from('reports').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
      ]);
      if (!mounted) return;
      setMetrics({
        users: usersCount ?? 0,
        rooms: roomsCount ?? 0,
        reports: reportsCount ?? 0,
        events: eventsCount ?? 0,
      });
      setLoading(false);
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-3xl bg-black/10 p-4">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Active users</p>
        <p className="mt-2 text-3xl font-semibold text-white">{loading ? '…' : metrics.users}</p>
      </div>
      <div className="rounded-3xl bg-black/10 p-4">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Live rooms</p>
        <p className="mt-2 text-3xl font-semibold text-white">{loading ? '…' : metrics.rooms}</p>
      </div>
      <div className="rounded-3xl bg-black/10 p-4">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Open reports</p>
        <p className="mt-2 text-3xl font-semibold text-white">{loading ? '…' : metrics.reports}</p>
      </div>
      <div className="rounded-3xl bg-black/10 p-4">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Scheduled events</p>
        <p className="mt-2 text-3xl font-semibold text-white">{loading ? '…' : metrics.events}</p>
      </div>
    </div>
  );
}
