import { ManagerShell } from '../../components/manager/ManagerShell';

const users = [
  { id: 'U-1021', name: 'Alicia Stone', country: 'US', status: 'Verified', vip: 'Gold' },
  { id: 'U-1022', name: 'Mina Chen', country: 'UK', status: 'Pending', vip: 'Basic' },
  { id: 'U-1023', name: 'Dawit Bekele', country: 'ET', status: 'Suspended', vip: 'Platinum' },
];

export default function ManagerUsersPage() {
  return (
    <ManagerShell title="User Operations" description="Search, review, moderate, and export user activity for daily operations." activeHref="/manager/users">
      <div className="glass p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-label">User search</p>
            <h3 className="text-lg font-semibold text-white">Moderation queue</h3>
          </div>
          <div className="flex gap-2">
            <input className="input-field min-w-[220px]" placeholder="Search user or UID" />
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
                <th>VIP</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}<div className="text-xs text-slate-500">{user.id}</div></td>
                  <td>{user.country}</td>
                  <td><span className={`badge ${user.status === 'Suspended' ? 'badge-red' : user.status === 'Pending' ? 'badge-orange' : 'badge-green'}`}>{user.status}</span></td>
                  <td>{user.vip}</td>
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
    </ManagerShell>
  );
}
