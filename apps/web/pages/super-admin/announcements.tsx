import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

export default function SuperAdminAnnouncementsPage() {
  return (
    <SuperAdminShell title="Announcements" description="Broadcast updates, safety notices, policy changes, and operational communications." activeHref="/super-admin/announcements">
      <div className="glass p-6">
        <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
          <p className="section-label mb-2">Broadcast composer</p>
          <textarea className="min-h-[140px] w-full rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-3 text-sm text-slate-200 outline-none" placeholder="Compose a platform-wide notice..." />
          <div className="mt-4 flex gap-2">
            <button className="btn-gold">Send Announcement</button>
            <button className="btn-ghost">Save Draft</button>
          </div>
        </div>
      </div>
    </SuperAdminShell>
  );
}
