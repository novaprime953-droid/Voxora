import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const vipUsers = [
  { id: 'VIP-401', name: 'Lina Vale', tier: 'Platinum', status: 'Active' },
  { id: 'VIP-402', name: 'Dax Monroe', tier: 'Gold', status: 'Review' },
];

export default function SuperAdminVipPage() {
  return (
    <SuperAdminShell title="VIP & Trusted Access" description="Manage privileged user tiers, trusted hosts, and account protections." activeHref="/super-admin/vip">
      <div className="glass p-6">
        <div className="grid gap-3">
          {vipUsers.map((user) => (
            <div key={user.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className="badge badge-blue">{user.tier}</span>
                  <span className="badge badge-green">{user.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
