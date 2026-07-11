import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const securityItems = [
  { label: 'Suspicious login attempts', value: '41' },
  { label: 'Flagged payment activity', value: '8' },
  { label: 'Device trust anomalies', value: '5' },
];

export default function SuperAdminSecurityPage() {
  return (
    <SuperAdminShell title="Security Center" description="Investigate fraud signals, access anomalies, payment risk, and account protection events." activeHref="/super-admin/security">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-3">
          {securityItems.map((item) => (
            <div key={item.label} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
