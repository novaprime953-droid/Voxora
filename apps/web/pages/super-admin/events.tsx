import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const events = [
  { id: 'EV-801', name: 'Night Market', status: 'Live', audience: '2.1k' },
  { id: 'EV-802', name: 'Creator Drop', status: 'Scheduled', audience: '860' },
];

export default function SuperAdminEventsPage() {
  return (
    <SuperAdminShell title="Event Center" description="Monitor scheduled events, launches, public gatherings, and moderation readiness." activeHref="/super-admin/events">
      <div className="glass p-6">
        <div className="grid gap-3">
          {events.map((event) => (
            <div key={event.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{event.name}</p>
                  <p className="text-sm text-slate-500">{event.id}</p>
                </div>
                <div className="flex gap-2">
                  <span className="badge badge-blue">{event.audience}</span>
                  <span className={`badge ${event.status === 'Live' ? 'badge-green' : 'badge-orange'}`}>{event.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
