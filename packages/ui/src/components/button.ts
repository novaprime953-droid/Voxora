export function Button({
  children,
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode; className?: string }) {
  return (
    <button
      className={`rounded-full bg-voxora-gold px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
