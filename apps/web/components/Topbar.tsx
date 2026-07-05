import Link from 'next/link';
import { useAuth } from '../lib/useAuth';
import { logout } from '../lib/useAuth';

export function Topbar() {
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-voxora-midnight/95 px-6 py-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-3xl bg-white/5 ring-1 ring-white/10" />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-voxora-glow">Voxora</p>
            <p className="text-sm text-slate-300">Realtime enterprise control</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/search" className="rounded-full bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
            Search
          </Link>
          {loading ? (
            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-400">Loading…</span>
          ) : user ? (
            <button
              onClick={() => logout()}
              className="rounded-full bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              Sign out
            </button>
          ) : (
            <Link href="/login" className="rounded-full bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
