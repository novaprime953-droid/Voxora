import Link from 'next/link';
import { SEO } from '../components/SEO';

export default function Custom500() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <SEO title="Server error" description="An unexpected server error occurred." />
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">500 error</p>
        <h1 className="mt-4 text-6xl font-semibold">Something went wrong</h1>
        <p className="mt-4 max-w-2xl text-slate-400">Our systems hit an error. Please try again later or contact support if the problem continues.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-voxora-gold px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
          Return home
        </Link>
      </div>
    </main>
  );
}
