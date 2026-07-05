import Link from 'next/link';

export default function HostsPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Hosts</p>
          <h1 className="text-4xl font-semibold">Host roster and live room managers.</h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">Host {idx + 1}</p>
                  <p className="text-sm text-slate-400">Active rooms: {idx + 1}</p>
                </div>
                <span className="rounded-full bg-voxora-glow px-3 py-1 text-xs font-semibold text-slate-950">Live</span>
              </div>
              <p className="mt-4 text-sm text-slate-300">Manage exclusive live shows, room invites, and host rewards.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/rooms" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">View rooms</Link>
                <button className="rounded-full border border-white/10 bg-black/10 px-4 py-2 text-sm transition hover:bg-white/10">Message</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
