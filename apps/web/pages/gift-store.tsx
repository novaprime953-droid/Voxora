export default function GiftStorePage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Gifts</p>
          <h1 className="text-4xl font-semibold">Gift store and premium offerings.</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Manage store items, gift collections, and special offers.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Aurora Gate', description: 'Rare VIP gift card', badge: 'Premium' },
            { title: 'Diamond Spark', description: 'Exclusive room boost', badge: 'Limited' },
            { title: 'Moonfall Token', description: 'Power up host rewards', badge: 'New' },
          ].map((item) => (
            <div key={item.title} className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.title}</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{item.description}</h2>
              <span className="mt-4 inline-flex rounded-full bg-voxora-gold/10 px-3 py-1 text-xs font-semibold uppercase text-voxora-gold">
                {item.badge}
              </span>
              <button className="mt-6 rounded-full bg-voxora-gold px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">Edit item</button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
