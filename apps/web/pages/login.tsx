import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { SEO } from '../components/SEO';
import { signIn } from '../lib/useAuth';
import { supabase } from '../lib/supabase';

const ROLE_ROUTES: Record<string, string> = {
  owner: '/owner',
  manager: '/manager',
  'super-admin': '/super-admin',
  admin: '/admin',
  bd: '/bd',
  agency: '/agency',
  host: '/host',
  'coins-seller': '/coins-seller',
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await signIn(email, password);
      // Fetch role from Supabase to redirect correctly
      const { data } = await supabase
        .from('profiles')
        .select('role')
        .eq('email', user.email)
        .single();
      const role = data?.role?.toLowerCase() ?? 'member';
      const dest = ROLE_ROUTES[role] ?? '/dashboard';
      router.push(dest);
    } catch (err: any) {
      setError(err?.message ?? 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ background: '#070b17' }}>
      <SEO title="Sign In" description="Sign in to Voxora Management Panel." />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-voxora-gold/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-voxora-glow/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl text-3xl font-bold text-slate-950"
            style={{ background: 'linear-gradient(135deg, #f4c430 0%, #c9a227 100%)', boxShadow: '0 0 40px rgba(244,196,48,0.3)' }}
          >
            V
          </div>
          <h1 className="text-2xl font-bold text-white">Voxora Management</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to your workspace</p>
        </div>

        <div
          className="rounded-4xl border border-white/8 p-8"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)', backdropFilter: 'blur(20px)' }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@voxora.app"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="input-field"
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/8 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-600">
            <Link href="/help-center" className="hover:text-slate-400 transition-colors">
              Need help?
            </Link>
            <span>Voxora Enterprise v2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
