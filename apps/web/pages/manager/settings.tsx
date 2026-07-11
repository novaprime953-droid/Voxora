import { ManagerShell } from '../../components/manager/ManagerShell';

export default function ManagerSettingsPage() {
  return (
    <ManagerShell title="Settings" description="Adjust profile and notification preferences without touching owner-only controls." activeHref="/manager/settings">
      <div className="glass p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Profile Settings', 'Manage name, avatar, and contact preferences'],
            ['Notification Preferences', 'Choose channels and delivery windows'],
            ['2FA', 'Secure the manager workspace'],
            ['Theme', 'Switch dark or light mode'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-white/8 bg-white/3 p-4">
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="mt-2 text-sm text-slate-400">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </ManagerShell>
  );
}
