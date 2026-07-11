import { ManagerShell } from '../../components/manager/ManagerShell';

const events = [
  { name: 'Lucky Draw', type: 'Daily', status: 'Live', participants: 124 },
  { name: 'PK Tournament', type: 'Weekly', status: 'Scheduled', participants: 42 },
];

export default function ManagerEventsPage() {
  return (
    <ManagerShell title="Event Center" description="Create, schedule, and oversee premium events and competitions." activeHref="/manager/events">
      <div className="grid gap-4 md:grid-cols-2">
        {events.map((event) => (
          <div key={event.name} className="glass p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{event.name}</p>
                <p className="text-sm text-slate-500">{event.type}</p>
              </div>
              <span className={`badge ${event.status === 'Live' ? 'badge-green' : 'badge-orange'}`}>{event.status}</span>
            </div>
            <div className="mt-4 text-sm text-slate-400">Participants: {event.participants}</div>
            <div className="mt-4 flex gap-2">
              <button className="btn-ghost px-3 py-1.5 text-xs">Schedule</button>
              <button className="btn-gold px-3 py-1.5 text-xs">Rewards</button>
            </div>
          </div>
        ))}
      </div>
    </ManagerShell>
  );
}
