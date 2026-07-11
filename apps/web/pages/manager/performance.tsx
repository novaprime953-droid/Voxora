import { ManagerShell } from '../../components/manager/ManagerShell';

export default function ManagerPerformancePage() {
  return (
    <ManagerShell title="Performance Dashboard" description="Track staff performance, resolution rates, and operational delivery." activeHref="/manager/performance">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Resolution Rate', '92%'],
            ['Success Rate', '96%'],
            ['Avg. Response', '3m'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </ManagerShell>
  );
}
