import Link from 'next/link';

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Owner control</p>
            <h1 className="text-4xl font-semibold">Voxora enterprise dashboard</h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Manage users, roles, rooms, assets, notifications, and audit logs with role-based security.
            </p>
          </div>
          <Link href="/" className="rounded-full bg-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/20">
            Back to landing
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Analytics</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm text-slate-400">Total Users</p>
                <p className="mt-2 text-3xl font-semibold">46.8K</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm text-slate-400">Total Rooms</p>
                <p className="mt-2 text-3xl font-semibold">1.8K</p>
              </div>
            </div>
          </section>
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Operations</p>
            <div className="mt-6 grid gap-4">
              <Link href="/users" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Users management
              </Link>
              <Link href="/rooms" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Rooms management
              </Link>
              <Link href="/reports" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Reports center
              </Link>
            </div>
          </section>
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Assets</p>
            <div className="mt-6 grid gap-4">
              <Link href="/banners" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Banners
              </Link>
              <Link href="/events" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Events
              </Link>
              <Link href="/notifications" className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                Notifications
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
