import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

type RoomRow = {
  id: string;
  title: string;
  host_id: string;
  room_type: string;
  capacity: number;
  is_private: boolean;
  password_protected: boolean;
  status: string;
  created_at: string;
  member_count: number;
};

export default function Rooms() {
  const [rooms, setRooms] = useState<RoomRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadRooms = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('rooms').select('*').order('created_at', { ascending: false }).limit(20);
      if (!mounted) return;
      if (!error) {
        setRooms((data ?? []) as RoomRow[]);
      }
      setLoading(false);
    };

    loadRooms();
    return () => {
      mounted = false;
    };
  }, []);

  const liveCount = useMemo(() => rooms.filter((room) => room.status === 'live').length, [rooms]);

  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Voice rooms</p>
            <h1 className="text-4xl font-semibold">Live rooms, seat demand, and host operations.</h1>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
            <span className="mr-2 text-voxora-glow">{liveCount}</span> live rooms • realtime presence enabled
          </div>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">Loading rooms…</div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {rooms.map((room) => (
              <div key={room.id} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-white">{room.title}</p>
                    <p className="text-sm text-slate-400">Host: {room.host_id.slice(0, 8)} · {room.member_count} listeners</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${room.status === 'live' ? 'bg-voxora-glow text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                    {room.status}
                  </span>
                </div>
                <div className="mt-6 grid gap-3 text-slate-300">
                  <p>Type: {room.room_type}</p>
                  <p>Capacity: {room.capacity} seats</p>
                  <p>Privacy: {room.is_private ? 'Private' : 'Public'} • Password: {room.password_protected ? 'Yes' : 'No'}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Open room</button>
                  <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Manage seats</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
