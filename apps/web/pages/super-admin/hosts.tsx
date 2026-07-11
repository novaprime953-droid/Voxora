import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const hosts = [
  { id: 'H-601', name: 'Sage Bell', status: 'Approved', rating: '4.9' },
  { id: 'H-602', name: 'Jules Ortiz', status: 'Under Review', rating: '4.3' },
];

export default function SuperAdminHostsPage() {
  return (
    <SuperAdminShell title="Host Oversight" description="Review host performance, trust level, policy adherence, and account status." activeHref="/super-admin/hosts">
      <div className="glass p-6">
        <div className="grid gap-3">
          {hosts.map((host) => (
            <div key={host.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{host.name}</p>
                  <p className="text-sm text-slate-500">{host.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className="badge badge-blue">★ {host.rating}</span>
                  <span className={`badge ${host.status === 'Under Review' ? 'badge-orange' : 'badge-green'}`}>{host.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
