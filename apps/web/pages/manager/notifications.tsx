import { ManagerShell } from '../../components/manager/ManagerShell';

export default function ManagerNotificationsPage() {
  return (
    <ManagerShell title="Notification Center" description="Broadcast targeted updates, schedule campaigns, and review delivery history." activeHref="/manager/notifications">
      <div className="glass p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-label">Campaign composer</p>
            <h3 className="text-lg font-semibold text-white">Create announcement</h3>
          </div>
          <button className="btn-gold">Send Broadcast</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="text-sm text-slate-400">Audience</p>
            <p className="mt-2 text-white">VIP users, hosts, agencies</p>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/3 p-4">
            <p className="text-sm text-slate-400">Delivery</p>
            <p className="mt-2 text-white">Push, in-app, email</p>
          </div>
        </div>
      </div>
    </ManagerShell>
  );
}
