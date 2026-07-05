export default function VipPage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">VIP</p>
          <h1 className="mt-3 text-4xl font-semibold">Exclusive VIP products and rewards.</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {['Silver VIP', 'Gold VIP', 'Platinum VIP', 'Diamond VIP'].map((plan) => (
              <div key={plan} className="rounded-3xl border border-white/10 bg-black/10 p-6">
                <p className="text-lg font-semibold text-white">{plan}</p>
                <p className="mt-3 text-sm text-slate-400">Premium benefits and priority access.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
