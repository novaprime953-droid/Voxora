import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const checks = [
  { id: 'V-301', name: 'Identity review', count: 6, status: 'Pending' },
  { id: 'V-302', name: 'Agency verification', count: 3, status: 'Approved' },
];

export default function SuperAdminVerificationPage() {
  return (
    <SuperAdminShell title="Verification Center" description="Track identity, onboarding, and compliance verification requests for users and organizations." activeHref="/super-admin/verification">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {checks.map((check) => (
            <div key={check.id} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm text-slate-400">{check.name}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{check.count}</p>
              <p className="mt-1 text-sm text-slate-500">{check.status}</p>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
