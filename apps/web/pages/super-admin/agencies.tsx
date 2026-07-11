import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const agencies = [
  { id: 'A-701', name: 'Northstar Agency', status: 'Approved', members: 24 },
  { id: 'A-702', name: 'Blue Signal', status: 'Pending', members: 7 },
];

export default function SuperAdminAgenciesPage() {
  return (
    <SuperAdminShell title="Agency Oversight" description="Manage partner agencies, trust status, onboarding, and membership compliance." activeHref="/super-admin/agencies">
      <div className="glass p-6">
        <div className="grid gap-3">
          {agencies.map((agency) => (
            <div key={agency.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{agency.name}</p>
                  <p className="text-sm text-slate-500">{agency.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className="badge badge-blue">{agency.members} members</span>
                  <span className={`badge ${agency.status === 'Pending' ? 'badge-orange' : 'badge-green'}`}>{agency.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
