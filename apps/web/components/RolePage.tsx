import { useMemo } from 'react';
import { AdminShell } from './AdminShell';
import { DashboardMetrics } from './DashboardMetrics';

interface RolePageProps {
  role: string;
  title: string;
  description: string;
  tasks: string[];
}

export function RolePage({ role, title, description, tasks }: RolePageProps) {
  const roleIntro = useMemo(
    () => ({
      owner: 'Owner-level access for strategic platform control and executive insights.',
      manager: 'Manager workspace for operations, moderation, and business workflows.',
      'super-admin': 'Super Admin oversight with the highest permissions and audit access.',
      admin: 'Admin tools for content, safety, and role-based management.',
      bd: 'Business Development controls for partnerships, campaigns, and growth.',
      agency: 'Agency workspace for talent, families, and partner operations.',
      host: 'Host dashboard for live room management and event coordination.',
      'coins-seller': 'Coins Seller panel for wallet products, purchases and payouts.',
    }[role] ?? 'Role-based workspace with secure admin tools.'),
    [role],
  );

  return (
    <AdminShell title={title} role={role} description={description}>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[32px] border border-white/10 bg-black/10 p-6 shadow-inner shadow-black/20">
          <div className="mb-6 space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Workspace brief</p>
            <p className="text-slate-200">{roleIntro}</p>
          </div>
          <div className="grid gap-4">
            {tasks.map((task) => (
              <div key={task} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                {task}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-voxora-glow">Quick metrics</p>
          <div className="mt-6">
            <DashboardMetrics />
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
