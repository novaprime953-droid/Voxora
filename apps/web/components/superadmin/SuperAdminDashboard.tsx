import { SuperAdminShell } from './SuperAdminShell';
import { MetricCard } from './MetricCard';

const cards = [
  { title: 'Online Users', value: '18,420', subtitle: 'Live moderation active', accent: '#49f0e6', icon: '●' },
  { title: 'Live Rooms', value: '328', subtitle: '64 under watch', accent: '#f4c430', icon: '◉' },
  { title: 'Pending Reports', value: '23', subtitle: '5 escalated', accent: '#ef4444', icon: '⚠' },
  { title: 'Pending Appeals', value: '12', subtitle: '3 urgent', accent: '#3b82f6', icon: '↺' },
  { title: 'Muted Users', value: '84', subtitle: 'voice/chat restrictions', accent: '#a855f7', icon: '🔇' },
  { title: 'Banned Users', value: '14', subtitle: 'temporary & permanent', accent: '#22c55e', icon: '⛔' },
];

const actions = ['Review Reports', 'Review Appeals', 'Suspend User', 'Lock Room', 'Approve Host', 'Approve Agency', 'Send Announcement', 'Emergency Broadcast'];

export function SuperAdminDashboard() {
  return (
    <SuperAdminShell title="Super Admin Panel" description="Secure moderation workspace for safety, enforcement, verification, and operational oversight." activeHref="/super-admin">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass p-6">
          <p className="section-label mb-3">Realtime moderation overview</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">Verification Queue</p>
              <p className="mt-2 text-2xl font-semibold text-white">18</p>
              <p className="mt-1 text-sm text-slate-500">KYC and identity checks</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">Content Review Queue</p>
              <p className="mt-2 text-2xl font-semibold text-white">9</p>
              <p className="mt-1 text-sm text-slate-500">Media and profile review</p>
            </div>
          </div>
        </div>

        <div className="glass p-6">
          <p className="section-label mb-4">Fast actions</p>
          <div className="space-y-2">
            {actions.map((action) => (
              <button key={action} className="flex w-full items-center justify-between rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/8 hover:text-white">
                <span>{action}</span>
                <span className="text-voxora-gold">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SuperAdminShell>
  );
}
