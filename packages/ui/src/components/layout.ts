export function PageLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
      <header className="mb-8">
        <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">{subtitle}</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
      </header>
      {children}
    </section>
  );
}
