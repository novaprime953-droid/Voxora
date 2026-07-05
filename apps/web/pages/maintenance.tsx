import Link from 'next/link';
import { SEO } from '../components/SEO';

export default function MaintenancePage() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <SEO title="Maintenance" description="Voxora is currently undergoing maintenance." />
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Maintenance mode</p>
        <h1 className="mt-4 text-6xl font-semibold">We'll be back soon</h1>
        <p className="mt-4 max-w-2xl text-slate-400">We are updating Voxora with new features. Check back later for the latest experience.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-voxora-gold px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
          Back to home
        </Link>
      </div>
    </main>
  );
}
