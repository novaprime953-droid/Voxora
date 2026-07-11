import { ManagerShell } from '../../components/manager/ManagerShell';

const rooms = [
  { id: 'R-401', name: 'Galaxy Lounge', category: 'Music', country: 'US', status: 'Live', popularity: 'High' },
  { id: 'R-402', name: 'Night Pulse', category: 'Chat', country: 'UK', status: 'Monitoring', popularity: 'Medium' },
];

export default function ManagerRoomsPage() {
  return (
    <ManagerShell title="Room Operations" description="Monitor rooms, oversee moderation, and manage live-room controls." activeHref="/manager/rooms">
      <div className="glass p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-label">Live room oversight</p>
            <h3 className="text-lg font-semibold text-white">Room monitoring</h3>
          </div>
          <button className="btn-gold">Create Room Alert</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {rooms.map((room) => (
            <div key={room.id} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{room.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{room.id}</p>
                </div>
                <span className="badge badge-green">{room.status}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-400">
                <span>Category: {room.category}</span>
                <span>•</span>
                <span>Country: {room.country}</span>
                <span>•</span>
                <span>Popularity: {room.popularity}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn-ghost px-3 py-1.5 text-xs">View Chat</button>
                <button className="btn-gold px-3 py-1.5 text-xs">Assign Moderator</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ManagerShell>
  );
}
