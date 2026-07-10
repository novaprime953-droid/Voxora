import { AdminShell } from '../components/AdminShell';

const vipTiers = [
  { name: 'Silver VIP', level: 1, color: '#94a3b8', price: 99, benefits: ['Priority queue', 'Silver frame', '10% coin bonus'] },
  { name: 'Gold VIP', level: 2, color: '#f4c430', price: 299, benefits: ['Gold frame', 'Exclusive rooms', '20% coin bonus', 'Custom badge'] },
  { name: 'Platinum VIP', level: 3, color: '#49f0e6', price: 599, benefits: ['Platinum frame', 'VIP lounge', '35% coin bonus', 'Priority support'] },
  { name: 'Diamond VIP', level: 4, color: '#a855f7', price: 999, benefits: ['Diamond frame', 'All rooms free', '50% coin bonus', 'Personal manager'] },
];

export default function VipPage() {
  return (
    <AdminShell title="VIP Center" description="Manage VIP tiers, benefits, pricing, and exclusive member perks.">
      <div className="space-y-6">
        {/* Tier cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vipTiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-3xl border p-5 transition hover:-translate-y-0.5"
              style={{
                borderColor: `${tier.color}30`,
                background: `linear-gradient(135deg, ${tier.color}08 0%, rgba(255,255,255,0.02) 100%)`,
              }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span
                  className="rounded-full px-2.5 py-1 text-xs font-bold"
                  style={{ background: `${tier.color}20`, color: tier.color }}
                >
                  Level {tier.level}
                </span>
                <span className="text-lg font-bold text-white">${tier.price}</span>
              </div>
              <p className="font-semibold text-white mb-3">{tier.name}</p>
              <ul className="space-y-1.5">
                {tier.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-slate-400">
                    <span style={{ color: tier.color }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <button
                className="mt-4 w-full rounded-2xl border py-2 text-xs font-medium transition hover:opacity-80"
                style={{ borderColor: `${tier.color}40`, color: tier.color, background: `${tier.color}10` }}
              >
                Edit Tier
              </button>
            </div>
          ))}
        </div>

        {/* VIP stats */}
        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: 'Total VIP Users', value: '12,841', color: '#f4c430' },
            { label: 'Diamond Members', value: '284', color: '#a855f7' },
            { label: 'VIP Revenue (MTD)', value: '$48.2K', color: '#22c55e' },
            { label: 'Renewals Due', value: '1,204', color: '#f97316' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-3xl border border-white/8 p-4"
              style={{ background: `linear-gradient(135deg, ${s.color}08 0%, rgba(255,255,255,0.02) 100%)` }}
            >
              <p className="section-label">{s.label}</p>
              <p className="mt-2 text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
