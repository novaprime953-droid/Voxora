import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const rooms = [
  { id: 'R-901', name: 'Echo Dome', category: 'Music', status: 'Live', risk: 'Medium' },
  { id: 'R-902', name: 'Redline', category: 'Chat', status: 'Monitoring', risk: 'High' },
];

export default function SuperAdminRoomsPage() {
  return (
    <SuperAdminShell title="Room Moderation" description="Monitor live rooms, inspect violations, and supervise moderation actions in real time." activeHref="/super-admin/rooms">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {rooms.map((room) => (
            <div key={room.id} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{room.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{room.id}</p>
                </div>
                <span className={`badge ${room.status === 'Live' ? 'badge-green' : 'badge-orange'}`}>{room.status}</span>
              </div>
              <div className="mt-4 text-sm text-slate-400">Category: {room.category} • Risk: {room.risk}</div>
              <div className="mt-4 flex gap-2">
                <button className="btn-ghost px-3 py-1.5 text-xs">View Chat</button>
                <button className="btn-gold px-3 py-1.5 text-xs">Lock Room</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
