export default function StorePage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Store</p>
          <h1 className="text-4xl font-semibold">Marketplace for coins, gifts, and VIP packs.</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Manage wallet products, featured items, and reward bundles for the Voxora community.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Premium Coins', subtitle: 'Instant wallet credit', price: '$19.99' },
            { title: 'VIP Gift Pack', subtitle: 'Exclusive badge + boosts', price: '$39.99' },
            { title: 'Family Bundle', subtitle: 'Invite 5 members', price: '$79.99' },
          ].map((item) => (
            <div key={item.title} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium transition hover:border-voxora-gold/40 hover:bg-white/10">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.title}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.subtitle}</h2>
              <p className="mt-4 text-lg text-voxora-gold">{item.price}</p>
              <button className="mt-6 rounded-full bg-voxora-gold px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">Manage</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
