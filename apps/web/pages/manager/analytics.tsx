import { ManagerShell } from '../../components/manager/ManagerShell';

const analytics = [
  { label: 'User Growth', value: '+12.4%' },
  { label: 'Revenue Trend', value: '+8.1%' },
  { label: 'Room Activity', value: '+5.3%' },
  { label: 'VIP Statistics', value: '+3.9%' },
];

export default function ManagerAnalyticsPage() {
  return (
    <ManagerShell title="Analytics" description="Read-only reporting for growth, revenue, room activity, and operating performance." activeHref="/manager/analytics">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => (
          <div key={item.label} className="glass p-5">
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="glass p-6">
        <p className="section-label mb-3">Performance trend</p>
        <div className="rounded-3xl border border-white/8 bg-white/3 p-4 text-sm text-slate-300">Charts and trend visuals are ready for integration with Recharts in the next phase.</div>
      </div>
    </ManagerShell>
  );
}
