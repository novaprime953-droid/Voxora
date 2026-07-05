import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-premium backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Voxora Dashboard</p>
              <h1 className="text-5xl font-semibold text-white">Premium voice social administration and public user portal.</h1>
              <p className="text-lg text-slate-300">
                Built for enterprise management, secure role-based control, and responsive user profile experiences on web and mobile.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/dashboard" className="rounded-full bg-voxora-gold px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
                  Owner Dashboard
                </Link>
                <Link href="/profile/123456" className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:bg-white/5">
                  Public Profile
                </Link>
              </div>
            </div>
            <div className="grid w-full gap-6 lg:w-[420px]">
              <div className="rounded-3xl border border-white/10 bg-voxora-surface/80 p-8 shadow-premium">
                <p className="text-sm text-slate-400">Live metrics</p>
                <div className="mt-6 grid grid-cols-2 gap-4 text-white">
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-xs uppercase text-slate-400">Active Rooms</p>
                    <p className="mt-3 text-3xl font-semibold">128</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-xs uppercase text-slate-400">Online Users</p>
                    <p className="mt-3 text-3xl font-semibold">8.2K</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-xs uppercase text-slate-400">VIP Revenue</p>
                    <p className="mt-3 text-3xl font-semibold">$74.2K</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-xs uppercase text-slate-400">Reports</p>
                    <p className="mt-3 text-3xl font-semibold">14</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
                <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Platform</p>
                <div className="mt-5 grid gap-3 text-slate-300">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span>Admin panels</span>
                    <span className="rounded-full bg-voxora-glow px-3 py-1 text-xs font-semibold text-slate-950">Secure</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span>Public profiles</span>
                    <span className="rounded-full bg-slate-700 px-3 py-1 text-xs">Responsive</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span>Realtime sync</span>
                    <span className="rounded-full bg-slate-700 px-3 py-1 text-xs">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
