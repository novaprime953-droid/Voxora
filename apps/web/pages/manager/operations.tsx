import { ManagerShell } from '../../components/manager/ManagerShell';
import { MetricCard } from '../../components/manager/MetricCard';

const cards = [
  { title: 'Daily Operations', value: '24/7', subtitle: 'Live oversight active', accent: '#49f0e6', icon: '◉' },
  { title: 'Approval Queue', value: '6', subtitle: 'Waiting review', accent: '#f4c430', icon: '⏱' },
  { title: 'Escalation Queue', value: '2', subtitle: 'Owner attention needed', accent: '#ef4444', icon: '⚠' },
  { title: 'Response Time', value: '3m', subtitle: 'Avg. handling window', accent: '#3b82f6', icon: '↺' },
];

export default function OperationsPage() {
  return (
    <ManagerShell title="Operations Center" description="Monitor day-to-day platform operations, pending work, and escalations." activeHref="/manager/operations">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <MetricCard key={card.title} {...card} />)}</div>
      <div className="glass p-6">
        <p className="section-label mb-3">Operational queue</p>
        <div className="space-y-3">
          {['Review host approvals', 'Resolve payment disputes', 'Escalate fraud case', 'Close pending reports'].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/3 px-4 py-3 text-sm text-slate-200">
              <span>{item}</span>
              <span className="badge badge-gold">Open</span>
            </div>
          ))}
        </div>
      </div>
    </ManagerShell>
  );
}
