import { ManagerShell } from '../../components/manager/ManagerShell';

export default function ManagerSecurityPage() {
  return (
    <ManagerShell title="Security Center" description="Review suspicious activity, blocked users, and risk signals without accessing owner-only controls." activeHref="/manager/security">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Suspicious Activity', '3 alerts'],
            ['Blocked Users', '12'],
            ['Device Activity', '84 sessions'],
            ['Risk Dashboard', 'Medium'],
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
