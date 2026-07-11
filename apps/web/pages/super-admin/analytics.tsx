import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

export default function SuperAdminAnalyticsPage() {
  return (
    <SuperAdminShell title="Platform Analytics" description="Review growth, retention, abuse trends, and moderation workload insights across the platform." activeHref="/super-admin/analytics">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="text-sm text-slate-400">Retention trend</p>
            <p className="mt-2 text-2xl font-semibold text-white">+8.4%</p>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="text-sm text-slate-400">Abuse incidents</p>
            <p className="mt-2 text-2xl font-semibold text-white">-12.8%</p>
          </div>
        </div>
      </div>
    </SuperAdminShell>
  );
}
