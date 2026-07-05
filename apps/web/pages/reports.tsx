import Link from 'next/link';

export default function Reports() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Report Center</p>
            <h1 className="text-4xl font-semibold">Review flagged users, rooms, and content.</h1>
          </div>
          <Link href="/dashboard" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10">
            Back to dashboard
          </Link>
        </div>
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
          <div className="grid gap-4">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-white">Report #{idx + 1}</p>
                    <p className="text-sm text-slate-400">Type: Room • Status: Open</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Review</button>
                    <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Resolve</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
