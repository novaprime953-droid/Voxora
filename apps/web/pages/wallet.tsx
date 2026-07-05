import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function WalletPage() {
  const [stats, setStats] = useState({ coins: 0, diamonds: 0, vipCredits: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('wallet_transactions').select('amount, type');
      if (!mounted) return;
      if (!error && data) {
        const coins = data.filter((item: any) => item.type === 'coins').reduce((sum: number, item: any) => sum + Number(item.amount || 0), 0);
        const diamonds = data.filter((item: any) => item.type === 'diamonds').reduce((sum: number, item: any) => sum + Number(item.amount || 0), 0);
        const vipCredits = data.filter((item: any) => item.type === 'vip_credits').reduce((sum: number, item: any) => sum + Number(item.amount || 0), 0);
        setStats({ coins, diamonds, vipCredits });
      }
      setLoading(false);
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-voxora-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Wallet</p>
          <h1 className="mt-3 text-4xl font-semibold">Balance, recharge, and withdrawal.</h1>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              ['Coins', stats.coins],
              ['Diamonds', stats.diamonds],
              ['VIP Credits', stats.vipCredits],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-black/10 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{loading ? '…' : value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
