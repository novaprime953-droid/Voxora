import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Metric {
  label: string;
  value: number | string;
  trend: number;
  color: string;
  bg: string;
  icon: string;
  suffix?: string;
}

interface MetricState {
  users: number;
  rooms: number;
  reports: number;
  events: number;
  transactions: number;
  hosts: number;
}

const sparkData = [40, 55, 45, 70, 60, 80, 75, 90, 85, 95];

function Sparkline({ color }: { color: string }) {
  const max = Math.max(...sparkData);
  return (
    <svg viewBox="0 0 100 30" className="h-8 w-20" preserveAspectRatio="none">
      <polyline
        points={sparkData.map((v, i) => `${(i / (sparkData.length - 1)) * 100},${30 - (v / max) * 28}`).join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function DashboardMetrics() {
  const [data, setData] = useState<MetricState>({ users: 0, rooms: 0, reports: 0, events: 0, transactions: 0, hosts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const [
        { count: users },
        { count: rooms },
        { count: reports },
        { count: events },
        { count: transactions },
        { count: hosts },
      ] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('rooms').select('*', { count: 'exact', head: true }),
        supabase.from('reports').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('wallet_transactions').select('*', { count: 'exact', head: true }),
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'host'),
      ]);
      if (!mounted) return;
      setData({
        users: users ?? 0,
        rooms: rooms ?? 0,
        reports: reports ?? 0,
        events: events ?? 0,
        transactions: transactions ?? 0,
        hosts: hosts ?? 0,
      });
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const metrics: Metric[] = [
    { label: 'Total Users', value: loading ? '—' : data.users.toLocaleString(), trend: 12.4, color: '#49f0e6', bg: 'rgba(73,240,230,0.08)', icon: '◎' },
    { label: 'Live Rooms', value: loading ? '—' : data.rooms.toLocaleString(), trend: 8.1, color: '#f4c430', bg: 'rgba(244,196,48,0.08)', icon: '◫' },
    { label: 'Open Reports', value: loading ? '—' : data.reports.toLocaleString(), trend: -3.2, color: '#ef4444', bg: 'rgba(239,68,68,0.08)', icon: '◈' },
    { label: 'Active Events', value: loading ? '—' : data.events.toLocaleString(), trend: 22.7, color: '#a855f7', bg: 'rgba(168,85,247,0.08)', icon: '◉' },
    { label: 'Transactions', value: loading ? '—' : data.transactions.toLocaleString(), trend: 15.3, color: '#22c55e', bg: 'rgba(34,197,94,0.08)', icon: '◆' },
    { label: 'Active Hosts', value: loading ? '—' : data.hosts.toLocaleString(), trend: 5.8, color: '#f97316', bg: 'rgba(249,115,22,0.08)', icon: '◇' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="group relative overflow-hidden rounded-3xl border border-white/8 p-5 transition-all duration-300 hover:border-white/15 hover:-translate-y-0.5"
          style={{ background: `linear-gradient(135deg, ${m.bg} 0%, rgba(255,255,255,0.02) 100%)` }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-500">{m.label}</p>
              <p className="mt-2 text-3xl font-bold text-white">{m.value}</p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className={`text-xs font-semibold ${m.trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {m.trend >= 0 ? '↑' : '↓'} {Math.abs(m.trend)}%
                </span>
                <span className="text-xs text-slate-600">vs last month</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-lg"
                style={{ background: m.bg, color: m.color }}
              >
                {m.icon}
              </div>
              <Sparkline color={m.color} />
            </div>
          </div>
          {/* Glow accent */}
          <div
            className="absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-20 blur-xl"
            style={{ background: m.color }}
          />
        </div>
      ))}
    </div>
  );
}
