import { ManagerShell } from '../../components/manager/ManagerShell';

const agencies = [
  { name: 'North Star', revenue: '$82k', hosts: 14, status: 'Pending' },
  { name: 'Luxe Talent', revenue: '$120k', hosts: 21, status: 'Approved' },
];

export default function ManagerAgenciesPage() {
  return (
    <ManagerShell title="Agency Center" description="Review agency approval requests, commissions, and performance." activeHref="/manager/agencies">
      <div className="grid gap-4 md:grid-cols-2">
        {agencies.map((agency) => (
          <div key={agency.name} className="glass p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{agency.name}</p>
                <p className="text-sm text-slate-500">{agency.hosts} hosts</p>
              </div>
              <span className={`badge ${agency.status === 'Approved' ? 'badge-green' : 'badge-orange'}`}>{agency.status}</span>
            </div>
            <div className="mt-4 text-sm text-slate-400">Revenue: {agency.revenue}</div>
            <div className="mt-4 flex gap-2">
              <button className="btn-ghost px-3 py-1.5 text-xs">Details</button>
              <button className="btn-gold px-3 py-1.5 text-xs">Approve</button>
            </div>
          </div>
        ))}
      </div>
    </ManagerShell>
  );
}
