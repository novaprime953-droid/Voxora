import { useEffect, useMemo, useState } from 'react';
import { AdminShell } from '../components/AdminShell';
import { supabase } from '../lib/supabase';

type TxRow = {
  id: string;
  user_id: string;
  type: string;
  amount: number;
  status: string;
  created_at: string;
  description: string;
};

const typeColors: Record<string, string> = {
  coins: 'badge-gold',
  diamonds: 'badge-glow',
  vip_credits: 'badge-purple',
  withdrawal: 'badge-red',
  recharge: 'badge-green',
  gift: 'badge-orange',
};

const statusColors: Record<string, string> = {
  completed: 'badge-green',
  pending: 'badge-gold',
  failed: 'badge-red',
  cancelled: 'bg-white/10 text-slate-500',
};

const TABS = ['All', 'Recharge', 'Withdrawal', 'Gifts', 'VIP'];

export default function WalletPage() {
  const [transactions, setTransactions] = useState<TxRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('wallet_transactions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!mounted) return;
      if (!error) setTransactions((data ?? []) as TxRow[]);
      setLoading(false);
    };
    load();
    return () => { mounted = false; };
  }, []);

  const totals = useMemo(() => {
    const coins = transactions.filter((t) => t.type === 'coins').reduce((s, t) => s + Number(t.amount ?? 0), 0);
    const diamonds = transactions.filter((t) => t.type === 'diamonds').reduce((s, t) => s + Number(t.amount ?? 0), 0);
    const vip = transactions.filter((t) => t.type === 'vip_credits').reduce((s, t) => s + Number(t.amount ?? 0), 0);
    const pending = transactions.filter((t) => t.status === 'pending').length;
    return { coins, diamonds, vip, pending };
  }, [transactions]);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchTab =
        tab === 'All' ||
        (tab === 'Recharge' && t.type === 'recharge') ||
        (tab === 'Withdrawal' && t.type === 'withdrawal') ||
        (tab === 'Gifts' && t.type === 'gift') ||
        (tab === 'VIP' && t.type === 'vip_credits');
      const matchSearch = !search || t.user_id?.includes(search) || t.description?.toLowerCase().includes(search.toLowerCase());
      return matchTab && matchSearch;
    });
  }, [transactions, tab, search]);

  return (
    <AdminShell title="Wallet & Finance" description="Manage coins, diamonds, recharges, withdrawals, and transactions.">
      <div className="space-y-4">
        {/* Balance cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Coins', value: totals.coins.toLocaleString(), color: '#f4c430', icon: '◆' },
            { label: 'Total Diamonds', value: totals.diamonds.toLocaleString(), color: '#49f0e6', icon: '◈' },
            { label: 'VIP Credits', value: totals.vip.toLocaleString(), color: '#a855f7', icon: '◉' },
            { label: 'Pending Requests', value: totals.pending, color: '#f97316', icon: '◎' },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-3xl border border-white/8 p-5"
              style={{ background: `linear-gradient(135deg, ${card.color}08 0%, rgba(255,255,255,0.02) 100%)` }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="section-label">{card.label}</p>
                <span style={{ color: card.color }} className="text-lg">{card.icon}</span>
              </div>
              <p className="text-2xl font-bold" style={{ color: card.color }}>
                {loading ? '—' : card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div
          className="rounded-3xl border border-white/8 p-4"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    tab === t
                      ? 'bg-voxora-gold/15 text-voxora-gold border border-voxora-gold/30'
                      : 'border border-white/8 text-slate-400 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transactions…"
                className="input-field max-w-xs"
              />
              <button className="btn-ghost text-xs px-4 py-2">Export CSV</button>
            </div>
          </div>
        </div>

        {/* Transaction table */}
        <div
          className="rounded-3xl border border-white/8 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          {loading ? (
            <div className="space-y-3 p-6">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-12 rounded-2xl" />)}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr className="border-b border-white/5">
                    <th>Transaction ID</th>
                    <th>User</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-500">No transactions found</td>
                    </tr>
                  ) : (
                    filtered.map((tx) => (
                      <tr key={tx.id}>
                        <td className="font-mono text-xs text-slate-400">{tx.id?.slice(0, 12)}…</td>
                        <td className="text-slate-300 font-mono text-xs">{tx.user_id?.slice(0, 8) ?? '—'}</td>
                        <td>
                          <span className={`badge text-xs ${typeColors[tx.type] ?? 'bg-white/10 text-slate-400'}`}>
                            {tx.type ?? '—'}
                          </span>
                        </td>
                        <td className="font-semibold text-white">{Number(tx.amount ?? 0).toLocaleString()}</td>
                        <td>
                          <span className={`badge text-xs ${statusColors[tx.status] ?? 'bg-white/10 text-slate-400'}`}>
                            {tx.status ?? 'pending'}
                          </span>
                        </td>
                        <td className="text-slate-400 max-w-[160px] truncate">{tx.description ?? '—'}</td>
                        <td className="text-slate-500 text-xs">
                          {tx.created_at ? new Date(tx.created_at).toLocaleDateString() : '—'}
                        </td>
                        <td>
                          <div className="flex gap-1.5">
                            <button className="rounded-xl border border-white/8 bg-white/3 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/8">
                              View
                            </button>
                            {tx.status === 'pending' && (
                              <button className="rounded-xl border border-green-500/20 bg-green-500/5 px-3 py-1.5 text-xs text-green-400 transition hover:bg-green-500/10">
                                Approve
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
