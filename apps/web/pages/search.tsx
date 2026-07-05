export default function SearchPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Search</p>
          <h1 className="mt-3 text-4xl font-semibold">Discover rooms, profiles, and events.</h1>
          <div className="mt-8 grid gap-4">
            <input placeholder="Search by user, room, tag, or event" className="w-full rounded-[24px] border border-white/10 bg-black/10 px-5 py-4 text-white outline-none transition hover:border-voxora-gold/40" />
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <p className="text-lg font-semibold">Search result {idx + 1}</p>
                <p className="mt-2 text-sm text-slate-400">Premium room or profile card description.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
