import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { SEO } from '../components/SEO';
import { signIn } from '../lib/useAuth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signIn(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Unable to sign in. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <SEO title="Login" description="Sign in to Voxora admin and workspace tools." />
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
        <div className="w-full rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-premium backdrop-blur-xl">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Voxora access</p>
            <h1 className="mt-4 text-4xl font-semibold">Sign in to your workspace</h1>
            <p className="mt-3 text-slate-400">Use your enterprise credentials to manage rooms, users, reports, and live experiences.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-slate-300">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white outline-none transition hover:border-voxora-gold/40"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-white outline-none transition hover:border-voxora-gold/40"
              />
            </div>

            {error ? <p className="rounded-3xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-voxora-gold px-5 py-4 font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Need help? <Link href="/help-center" className="text-voxora-gold underline">Contact support</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
