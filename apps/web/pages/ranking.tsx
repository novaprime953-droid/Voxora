import Link from 'next/link';

export default function RankingPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Ranking</p>
          <h1 className="text-4xl font-semibold">Platform leaderboard and ranking insights.</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Track the most influential hosts, VIP creators, and trending rooms.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {['Top Hosts', 'VIP Creators', 'Trending Rooms'].map((category) => (
            <div key={category} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{category}</p>
              <div className="mt-6 space-y-3 text-white">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="rounded-3xl bg-black/10 p-4">
                    <p className="font-semibold">#{idx + 1} {category.split(' ')[0]} {idx + 1}</p>
                    <p className="text-sm text-slate-400">Points: {Math.floor(Math.random() * 1000) + 1800}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-[32px] border border-white/10 bg-black/10 p-8 shadow-inner shadow-black/20">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Next steps</p>
          <p className="mt-3 text-slate-300">Use ranking insights to reward top creators, promote premium rooms, and optimize engagement.</p>
          <Link href="/dashboard" className="mt-6 inline-flex rounded-full bg-voxora-gold px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
