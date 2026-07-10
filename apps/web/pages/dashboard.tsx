import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { DashboardMetrics } from '../components/DashboardMetrics';
import { supabase } from '../lib/supabase';

interface ActivityItem {
  id: string;
  type: string;
  message: string;
  time: string;
  severity: 'info' | 'warning' | 'danger' | 'success';
}

const mockActivity: ActivityItem[] = [
  { id: '1', type: 'Report', message: 'User #4821 reported for spam in Galaxy Lounge', time: '2m ago', severity: 'warning' },
  { id: '2', type: 'Join', message: 'New host "StarVoice" joined agency #12', time: '5m ago', severity: 'success' },
  { id: '3', type: 'Ban', message: 'User #3301 permanently banned by Super Admin', time: '12m ago', severity: 'danger' },
  { id: '4', type: 'Recharge', message: 'User #9912 recharged 50,000 coins', time: '18m ago', severity: 'success' },
  { id: '5', type: 'Room', message: 'Room "Night Vibes" created with 200 capacity', time: '25m ago', severity: 'info' },
  { id: '6', type: 'VIP', message: 'User #7741 upgraded to VIP Level 5', time: '31m ago', severity: 'info' },
  { id: '7', type: 'Withdraw', message: 'Withdrawal request #992 submitted ($240)', time: '45m ago', severity: 'warning' },
  { id: '8', type: 'Event', message: 'Season Event "Summer Glow" launched', time: '1h ago', severity: 'success' },
];

const severityStyles = {
  info: { dot: 'bg-blue-400', badge: 'bg-blue-500/15 text-blue-400' },
  warning: { dot: 'bg-voxora-gold', badge: 'bg-voxora-gold/15 text-voxora-gold' },
  danger: { dot: 'bg-red-400', badge: 'bg-red-500/15 text-red-400' },
  success: { dot: 'bg-green-400', badge: 'bg-green-500/15 text-green-400' },
};

const quickLinks = [
  { label: 'User Management', href: '/users', icon: '◎', color: '#49f0e6', desc: 'Search, ban, edit users' },
  { label: 'Room Management', href: '/rooms', icon: '◫', color: '#f4c430', desc: 'Monitor live rooms' },
  { label: 'Report Center', href: '/reports', icon: '◈', color: '#ef4444', desc: 'Review flagged content' },
  { label: 'Wallet & Finance', href: '/wallet', icon: '◆', color: '#22c55e', desc: 'Coins, withdrawals' },
  { label: 'Events Center', href: '/events', icon: '◉', color: '#a855f7', desc: 'Create & manage events' },
  { label: 'Agency Panel', href: '/agency', icon: '◇', color: '#f97316', desc: 'Agencies & hosts' },
  { label: 'VIP Center', href: '/vip', icon: '◆', color: '#f4c430', desc: 'VIP tiers & benefits' },
  { label: 'Notifications', href: '/notifications', icon: '◎', color: '#ff5ec4', desc: 'Push & broadcast' },
  { label: 'Settings', href: '/settings', icon: '⚙', color: '#64748b', desc: 'System configuration' },
];

const revenueData = [
  { month: 'Jan', value: 42 },
  { month: 'Feb', value: 58 },
  { month: 'Mar', value: 51 },
  { month: 'Apr', value: 74 },
  { month: 'May', value: 68 },
  { month: 'Jun', value: 89 },
  { month: 'Jul', value: 95 },
  { month: 'Aug', value: 82 },
  { month: 'Sep', value: 110 },
  { month: 'Oct', value: 98 },
  { month: 'Nov', value: 125 },
  { month: 'Dec', value: 140 },
];

function RevenueChart() {
  const max = Math.max(...revenueData.map((d) => d.value));
  return (
    <div className="flex items-end gap-1.5 h-28">
      {revenueData.map((d) => (
        <div key={d.month} className="group flex flex-1 flex-col items-center gap-1">
          <div className="relative w-full">
            <div
              className="w-full rounded-t-lg transition-all duration-500 group-hover:opacity-100"
              style={{
                height: `${(d.value / max) * 96}px`,
                background: 'linear-gradient(180deg, #f4c430 0%, rgba(244,196,48,0.3) 100%)',
                opacity: 0.7,
              }}
            />
          </div>
          <span className="text-[9px] text-slate-600">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [liveRooms, setLiveRooms] = useState(0);
  const [onlineUsers, setOnlineUsers] = useState(0);

  useEffect(() => {
    supabase.from('rooms').select('*', { count: 'exact', head: true }).eq('status', 'live').then(({ count }) => {
      setLiveRooms(count ?? 0);
    });
    supabase.from('profiles').select('*', { count: 'exact', head: true }).then(({ count }) => {
      setOnlineUsers(count ?? 0);
    });
  }, []);

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Hero header */}
        <div
          className="relative overflow-hidden rounded-4xl border border-white/8 p-6 sm:p-8"
          style={{ background: 'linear-gradient(135deg, rgba(244,196,48,0.08) 0%, rgba(73,240,230,0.04) 50%, rgba(255,255,255,0.02) 100%)' }}
        >
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="badge badge-gold">Owner Control</span>
                <span className="flex items-center gap-1.5 rounded-full bg-green-500/15 px-2.5 py-0.5 text-xs font-semibold text-green-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  System Online
                </span>
              </div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">Voxora Enterprise Dashboard</h1>
              <p className="mt-1 text-sm text-slate-400">
                {liveRooms} live rooms · {onlineUsers.toLocaleString()} registered users · Real-time monitoring active
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/reports" className="btn-danger text-sm px-4 py-2">
                View Reports
              </Link>
              <Link href="/settings" className="btn-ghost text-sm px-4 py-2">
                System Settings
              </Link>
            </div>
          </div>
          {/* Decorative glow */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-voxora-gold/5 blur-3xl" />
          <div className="absolute -bottom-10 left-1/3 h-40 w-40 rounded-full bg-voxora-glow/5 blur-3xl" />
        </div>

        {/* Metrics */}
        <DashboardMetrics />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Revenue chart */}
          <div
            className="lg:col-span-2 rounded-3xl border border-white/8 p-6"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="section-label">Revenue Overview</p>
                <p className="mt-1 text-2xl font-bold text-white">$1.28M</p>
                <p className="text-xs text-green-400 mt-0.5">↑ 18.4% vs last year</p>
              </div>
              <div className="flex gap-2">
                {['1M', '3M', '1Y'].map((t) => (
                  <button
                    key={t}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${t === '1Y' ? 'bg-voxora-gold/15 text-voxora-gold' : 'text-slate-500 hover:text-white'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <RevenueChart />
          </div>

          {/* Live activity */}
          <div
            className="rounded-3xl border border-white/8 p-6"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="section-label">Live Activity</p>
              <span className="flex items-center gap-1.5 text-xs text-green-400">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-hide">
              {mockActivity.map((item) => {
                const s = severityStyles[item.severity];
                return (
                  <div key={item.id} className="flex gap-3">
                    <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${s.dot}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`badge text-[10px] px-1.5 py-0.5 ${s.badge}`}>{item.type}</span>
                        <span className="text-xs text-slate-600">{item.time}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">{item.message}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="section-label mb-4">Quick Access</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center gap-3 rounded-3xl border border-white/8 bg-white/3 p-4 transition-all duration-200 hover:border-white/15 hover:bg-white/6 hover:-translate-y-0.5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-lg transition group-hover:scale-110"
                  style={{ background: `${link.color}15`, color: link.color }}
                >
                  {link.icon}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{link.label}</p>
                  <p className="truncate text-xs text-slate-500">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
