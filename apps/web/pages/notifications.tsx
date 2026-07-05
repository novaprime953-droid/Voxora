export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Notifications</p>
          <h1 className="mt-3 text-4xl font-semibold">Notification composer and delivery control.</h1>
          <div className="mt-8 grid gap-4">
            {['Global', 'Role-based', 'Country', 'Single user'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <p className="font-semibold text-white">{item} push</p>
                <p className="text-sm text-slate-400">Target by audience, role, or region.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
