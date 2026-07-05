export default function FamilyPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Family</p>
          <h1 className="mt-3 text-4xl font-semibold">Family system and member management.</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {['Members', 'Rank', 'Family Gifts'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-black/10 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item}</p>
                <p className="mt-4 text-3xl font-semibold text-white">--</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
