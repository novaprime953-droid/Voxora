import { getExtractAssetPath } from '../lib/extract-assets';

export function ProfileHero({ id }: { id: string | string[] | undefined }) {
  const profileId = Array.isArray(id) ? id[0] : id ?? '123456';
  const cover = getExtractAssetPath('Frames/17036c01ee0f2964fa4d3f2bd2034a0d.webp');
  const badge = getExtractAssetPath('NiuChat-organized/vip/vip_1/ui/ic_vip_icon_bg_1.webp');

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-premium">
      <img src={cover} alt="Profile cover" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="relative grid gap-8 lg:grid-cols-[280px_minmax(1fr,_1fr)] lg:items-end">
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-voxora-gold/20 blur-3xl" />
          <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/30">
            <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-voxora-gold bg-slate-950">
              <img src={badge} alt="VIP badge" className="absolute inset-0 h-full w-full object-cover opacity-90" />
              <div className="absolute inset-0 grid place-items-center text-4xl font-bold text-white">VA</div>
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
                <span className="rounded-full bg-white/5 px-4 py-2">#ID: {profileId}</span>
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
  );
}
