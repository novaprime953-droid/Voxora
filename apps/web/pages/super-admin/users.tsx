import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const users = [
  { id: 'U-2001', name: 'Mina Sol', country: 'US', status: 'Verified', risk: 'Low' },
  { id: 'U-2002', name: 'Nico Reed', country: 'GB', status: 'Suspended', risk: 'High' },
  { id: 'U-2003', name: 'Asha Khan', country: 'IN', status: 'Pending', risk: 'Medium' },
];

export default function SuperAdminUsersPage() {
  return (
    <SuperAdminShell title="User Moderation" description="Advanced moderation tools for account review, warnings, bans, wallet protection, and evidence review." activeHref="/super-admin/users">
      <div className="glass p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-label">User review queue</p>
            <h3 className="text-lg font-semibold text-white">Moderation search</h3>
          </div>
          <div className="flex gap-2">
            <input className="input-field min-w-[220px]" placeholder="Search UID, nickname, email" />
            <button className="btn-ghost">Filter</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Country</th>
                <th>Status</th>
                <th>Risk</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}<div className="text-xs text-slate-500">{user.id}</div></td>
                  <td>{user.country}</td>
                  <td><span className={`badge ${user.status === 'Suspended' ? 'badge-red' : user.status === 'Pending' ? 'badge-orange' : 'badge-green'}`}>{user.status}</span></td>
                  <td>{user.risk}</td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <button className="btn-ghost px-3 py-1.5 text-xs">View</button>
                      <button className="btn-gold px-3 py-1.5 text-xs">Action</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SuperAdminShell>
  );
}
