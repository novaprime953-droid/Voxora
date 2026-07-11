import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

export default function SuperAdminSettingsPage() {
  return (
    <SuperAdminShell title="Super Admin Settings" description="Control panel preferences, capabilities, escalation settings, and workflow defaults." activeHref="/super-admin/settings">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="section-label mb-2">Escalation defaults</p>
            <p className="text-sm text-slate-400">Critical reports escalate automatically to the security queue.</p>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="section-label mb-2">Policy automation</p>
            <p className="text-sm text-slate-400">Auto-suspend signals are enabled for high-risk repeat violations.</p>
          </div>
        </div>
      </div>
    </SuperAdminShell>
  );
}
