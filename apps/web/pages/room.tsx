import Link from 'next/link';

export default function RoomPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Room details</p>
          <h1 className="text-4xl font-semibold">Featured room experience</h1>
          <p className="mt-3 max-w-2xl text-slate-300">View room status, attendees, and speaker controls for a specific live session.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Active Room</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Velvet Lounge</h2>
              </div>
              <span className="rounded-full bg-voxora-gold px-4 py-2 text-sm font-semibold text-slate-950">Live</span>
            </div>
            <div className="mt-8 grid gap-4 text-slate-300">
              <p>Host: Sapphire</p>
              <p>Listeners: 321</p>
              <p>Speaker limit: 8</p>
              <p>Category: VIP lounge</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-full bg-voxora-gold px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">Manage room</button>
              <button className="rounded-full border border-white/10 bg-white/5 px-5 py-3 transition hover:bg-white/10">Message host</button>
            </div>
          </section>
          <section className="rounded-[32px] border border-white/10 bg-black/10 p-8 shadow-inner shadow-black/20">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Quick actions</p>
            <div className="mt-6 grid gap-4">
              {['Invite speaker', 'Mute room', 'End session', 'View logs'].map((item) => (
                <button key={item} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm text-white transition hover:bg-white/10">
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Related</p>
              <Link href="/rooms" className="mt-4 block text-voxora-gold transition hover:text-amber-300">Browse rooms</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
