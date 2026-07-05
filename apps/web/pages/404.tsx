import Link from 'next/link';
import { SEO } from '../components/SEO';

export default function Custom404() {
  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <SEO title="Page not found" description="The page you are looking for does not exist." />
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">404 error</p>
        <h1 className="mt-4 text-6xl font-semibold">Page not found</h1>
        <p className="mt-4 max-w-2xl text-slate-400">We couldn't find the page you're looking for. Try returning to the dashboard or home page.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-voxora-gold px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">
          Go home
        </Link>
      </div>
    </main>
  );
}
