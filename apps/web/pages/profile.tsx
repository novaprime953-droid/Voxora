import Link from 'next/link';

export default function ProfileHomePage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-premium backdrop-blur-xl">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Public profile</p>
            <h1 className="mt-3 text-4xl font-semibold">Browse featured creators and VIP profiles.</h1>
            <p className="mt-4 text-slate-300">View premium user cards, earned badges, and VIP assets from the Voxora network.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {['123456', '654321', '789012'].map((profileId) => (
              <Link key={profileId} href={`/profile/${profileId}`} className="group rounded-[28px] border border-white/10 bg-black/10 p-6 transition hover:border-voxora-gold/40 hover:bg-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Profile ID</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{profileId}</p>
                  </div>
                  <span className="rounded-full bg-voxora-gold px-3 py-1 text-xs font-semibold uppercase text-slate-950">View</span>
                </div>
                <p className="mt-4 text-sm text-slate-300">Open the profile page for rich VIP and host details.</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
