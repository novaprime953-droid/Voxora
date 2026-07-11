import { ManagerShell } from './ManagerShell';
import { MetricCard } from './MetricCard';

const summaryCards = [
  { title: 'Today Active Users', value: '18,420', subtitle: '+8.2% vs yesterday', accent: '#49f0e6', icon: '●' },
  { title: 'Online Users', value: '1,842', subtitle: 'Peak 2,103', accent: '#f4c430', icon: '◉' },
  { title: 'Live Rooms', value: '328', subtitle: '24 hosting now', accent: '#a855f7', icon: '◈' },
  { title: 'Pending Reports', value: '23', subtitle: '5 escalated', accent: '#ef4444', icon: '⚠' },
  { title: 'Pending Approvals', value: '12', subtitle: '6 hosts / 6 agencies', accent: '#3b82f6', icon: '✓' },
  { title: 'Revenue', value: '$1.54M', subtitle: 'Read-only summary', accent: '#22c55e', icon: '◌' },
];

const quickActions = ['Approve Hosts', 'Approve Agencies', 'Review Reports', 'Create Announcement', 'Send Broadcast', 'Manage Events'];

export function ManagerDashboard() {
  return (
    <ManagerShell title="General Manager Panel" description="Premium operations dashboard for daily oversight, approvals, moderation, and business performance." activeHref="/manager">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {summaryCards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="section-label">Operations Snapshot</p>
              <h3 className="text-lg font-semibold text-white">Daily platform health</h3>
            </div>
            <span className="badge badge-green">Healthy</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">Staff Performance</p>
              <p className="mt-2 text-2xl font-semibold text-white">92%</p>
              <p className="mt-1 text-sm text-slate-500">Response and resolution rate</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">Pending Work</p>
              <p className="mt-2 text-2xl font-semibold text-white">11 tasks</p>
              <p className="mt-1 text-sm text-slate-500">Escalations and approvals</p>
            </div>
          </div>
        </div>

        <div className="glass p-6">
          <p className="section-label mb-4">Quick Actions</p>
          <div className="space-y-2">
            {quickActions.map((action) => (
              <button key={action} className="flex w-full items-center justify-between rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/8 hover:text-white">
                <span>{action}</span>
                <span className="text-voxora-gold">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ManagerShell>
  );
}
