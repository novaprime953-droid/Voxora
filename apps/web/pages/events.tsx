export default function Events() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Events</p>
          <h1 className="text-4xl font-semibold">Create festival, VIP, and reward events.</h1>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
          <div className="grid gap-4">
            {['Recharge event', 'VIP celebration', 'Season launch'].map((title) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="text-sm text-slate-400">Scheduled campaign with analytics.</p>
                  </div>
                  <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Manage</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
