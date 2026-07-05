export default function Banners() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Banner Management</p>
          <h1 className="text-4xl font-semibold">Upload, schedule, and track banners.</h1>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
          <div className="grid gap-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">Campaign {idx + 1}</p>
                    <p className="text-sm text-slate-400">Target: Global • Active</p>
                  </div>
                  <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
