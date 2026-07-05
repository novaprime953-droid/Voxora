export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Settings</p>
          <h1 className="mt-3 text-4xl font-semibold">Platform and security settings.</h1>
          <div className="mt-8 grid gap-4">
            {['Security', 'Permissions', 'Audit logs', 'System settings'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-black/10 p-5">
                <p className="font-semibold text-white">{item}</p>
                <p className="text-sm text-slate-400">Manage access and platform configuration.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
