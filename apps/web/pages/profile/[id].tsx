import { useRouter } from 'next/router';
import Link from 'next/link';
import { ProfileHero } from '../../components/ProfileHero';

export default function ProfilePage() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <main className="min-h-screen bg-gradient-to-br from-voxora-midnight via-slate-950 to-slate-900 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 space-y-8">
        <ProfileHero id={id} />
          <div className="relative overflow-hidden rounded-[32px] bg-[#0f172a]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(116,255,239,0.35),_transparent_35%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(244,196,48,0.18),_transparent_30%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_45%)]" />
            <div className="relative p-12">
              <div className="grid gap-6 lg:grid-cols-[280px_minmax(1fr,_1fr)] lg:items-end">
                <div className="relative">
                  <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-voxora-gold/20 blur-3xl" />
                  <div className="rounded-[32px] border border-white/10 bg-slate-950/85 p-6 shadow-2xl shadow-slate-950/30">
                    <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-voxora-gold bg-slate-950">
                      <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.18),transparent_55%)]" />
                      <div className="grid h-full place-items-center text-4xl font-bold text-white">VA</div>
                    </div>
                    <div className="mt-5 space-y-3 text-sm text-slate-300">
                      <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-voxora-glow">
                        VIP 7
                      </p>
                      <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
                        Level 48
                      </p>
                      <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
                        Verified
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Profile</p>
                      <h1 className="text-5xl font-semibold text-white">Ariana Noire</h1>
                      <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-300">
                        <span className="rounded-full bg-white/5 px-4 py-2">#ID: {id ?? '123456'}</span>
                        <span className="rounded-full bg-white/5 px-4 py-2">Country: UAE</span>
                        <span className="rounded-full bg-white/5 px-4 py-2">Online</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button className="rounded-full bg-voxora-gold px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-300">Copy ID</button>
                      <button className="rounded-full border border-white/15 bg-white/5 px-5 py-3 transition hover:bg-white/10">Share</button>
                    </div>
                  </div>
                  <div className="grid gap-4 rounded-[28px] bg-slate-950/70 p-6 shadow-inner shadow-black/20 lg:grid-cols-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Followers</p>
                      <p className="mt-2 text-3xl font-semibold text-white">21.4K</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Following</p>
                      <p className="mt-2 text-3xl font-semibold text-white">1.2K</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Visitors</p>
                      <p className="mt-2 text-3xl font-semibold text-white">6.8K</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <section className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">About</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Profile details</h2>
              </div>
              <Link href="/profile/edit" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10">
                Edit profile
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ['Bio', 'Curating velvet rooms, premium events, and high-tier connections.'],
                ['Family', 'Velvet Circle'],
                ['Agency', 'Luna Agency'],
                ['Host', 'Yes'],
                ['CP Partner', 'Open'],
                ['Join Date', 'Jan 12, 2024'],
                ['Last Active', '2m ago'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-black/10 p-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{label}</p>
                  <p className="mt-2 text-sm text-slate-200">{value}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Actions</p>
            <div className="mt-6 grid gap-3">
              {[
                'Message',
                'Send Gift',
                'Invite to Room',
                'Report',
                'Block',
                'View Family',
              ].map((action) => (
                <button key={action} className="rounded-3xl border border-white/10 bg-black/10 px-4 py-4 text-left text-sm text-white transition hover:border-voxora-gold/40 hover:bg-white/10">
                  {action}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Honor</p>
            <div className="mt-6 grid gap-3">
              {['Official', 'Owner', 'Manager', 'VIP', 'Champion'].map((badge) => (
                <div key={badge} className="rounded-3xl border border-white/10 bg-black/10 px-4 py-4 text-sm text-white">
                  {badge} badge unlocked
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Gifts</p>
            <div className="mt-6 grid gap-3">
              {['Top Gift: Aurora Gate', 'Total Gift Value: 24.5K', 'Top Gifter: @velvet'].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-black/10 px-4 py-4 text-sm text-white">
                  {item}
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-premium">
            <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Statistics</p>
            <div className="mt-6 space-y-3 text-white/90">
              <p>Followers: 21.4K</p>
              <p>Popularity: 96%</p>
              <p>Room Hours: 1.5K</p>
              <p>Gift Income: 14.9K</p>
              <p>Progress: Level 48</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
