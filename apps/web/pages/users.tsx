import Link from 'next/link';

export default function Users() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">User Management</p>
            <h1 className="text-4xl font-semibold">Search, review, and control platform users.</h1>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">Search users by ID, name, email, role, or country.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-full bg-voxora-gold px-5 py-3 text-slate-950 transition hover:bg-amber-300">New user</button>
                <button className="rounded-full border border-white/10 bg-white/5 px-5 py-3 transition hover:bg-white/10">Filters</button>
              </div>
            </div>
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="rounded-3xl border border-white/10 bg-black/10 p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-white">User 0{idx + 1}</p>
                      <p className="text-sm text-slate-400">Role: Admin • Country: UAE</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">View</button>
                      <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Ban</button>
                      <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10">Edit</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Quick actions</p>
            <div className="mt-6 grid gap-4">
              {['Ban user', 'Reset password', 'Force logout', 'Change role'].map((item) => (
                <button key={item} className="rounded-3xl border border-white/10 bg-black/10 px-4 py-4 text-left text-sm transition hover:bg-white/10">
                  {item}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
