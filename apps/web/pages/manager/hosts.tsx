import { ManagerShell } from '../../components/manager/ManagerShell';

const hosts = [
  { name: 'Lina', rating: '4.9', earnings: '$3.2k', status: 'Approved' },
  { name: 'Rico', rating: '4.7', earnings: '$2.4k', status: 'Pending' },
];

export default function ManagerHostsPage() {
  return (
    <ManagerShell title="Host Center" description="Review approvals, monitor performance, and manage host compliance." activeHref="/manager/hosts">
      <div className="grid gap-4 md:grid-cols-2">
        {hosts.map((host) => (
          <div key={host.name} className="glass p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{host.name}</p>
                <p className="text-sm text-slate-500">Rating {host.rating}</p>
              </div>
              <span className={`badge ${host.status === 'Approved' ? 'badge-green' : 'badge-orange'}`}>{host.status}</span>
            </div>
            <div className="mt-4 text-sm text-slate-400">Earnings: {host.earnings}</div>
            <div className="mt-4 flex gap-2">
              <button className="btn-ghost px-3 py-1.5 text-xs">Profile</button>
              <button className="btn-gold px-3 py-1.5 text-xs">Review</button>
            </div>
          </div>
        ))}
      </div>
    </ManagerShell>
  );
}
