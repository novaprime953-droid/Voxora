export function Badge({ label }: { label: string }) {
  return <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-slate-300">{label}</span>;
}
