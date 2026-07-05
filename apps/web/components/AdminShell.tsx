import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface AdminShellProps {
  title: string;
  description: string;
  role?: string;
  children: ReactNode;
}

export function AdminShell({ title, description, role, children }: AdminShellProps) {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[280px_minmax(1fr,_1fr)]">
        <Sidebar />
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium backdrop-blur-xl">
          <div className="mb-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">{title}</p>
              {role ? (
                <span className="rounded-full bg-voxora-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-voxora-gold">
                  {role}
                </span>
              ) : null}
            </div>
            <h1 className="text-4xl font-semibold text-white">{title}</h1>
            <p className="max-w-3xl text-slate-300">{description}</p>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
