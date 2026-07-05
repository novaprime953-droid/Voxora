import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface DashboardShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function DashboardShell({ title, description, children }: DashboardShellProps) {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[280px_minmax(1fr,_1fr)]">
        <Sidebar />
        <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium backdrop-blur-xl">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">{title}</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">{description}</p>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
