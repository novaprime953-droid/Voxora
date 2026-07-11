import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { AdminShell } from '../AdminShell';

const sections = [
  { label: 'Dashboard', href: '/manager' },
  { label: 'Operations', href: '/manager/operations' },
  { label: 'Users', href: '/manager/users' },
  { label: 'Rooms', href: '/manager/rooms' },
  { label: 'Hosts', href: '/manager/hosts' },
  { label: 'Agencies', href: '/manager/agencies' },
  { label: 'Reports', href: '/manager/reports' },
  { label: 'Events', href: '/manager/events' },
  { label: 'Notifications', href: '/manager/notifications' },
  { label: 'Analytics', href: '/manager/analytics' },
  { label: 'Performance', href: '/manager/performance' },
  { label: 'Security', href: '/manager/security' },
  { label: 'Support', href: '/manager/support' },
  { label: 'Settings', href: '/manager/settings' },
];

interface ManagerShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  activeHref?: string;
}

export function ManagerShell({ title, description, children, activeHref }: ManagerShellProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = activeHref ?? router.pathname;

  const breadcrumbs = useMemo(() => {
    const match = sections.find((section) => section.href === current);
    return match ? [match.label] : [title];
  }, [current, title]);

  return (
    <AdminShell title={title} description={description} role="general manager">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>General Manager</span>
            <span>/</span>
            <span className="text-slate-300">{breadcrumbs.join(' / ')}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost">Export Report</button>
            <button className="btn-gold">Create Action</button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="glass p-4 lg:sticky lg:top-24 lg:h-fit">
            <p className="section-label mb-3">Panel Areas</p>
            <div className="space-y-1">
              {sections.map((section) => {
                const isActive = current === section.href;
                return (
                  <Link
                    key={section.href}
                    href={section.href}
                    className={`flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm transition ${isActive ? 'bg-voxora-gold/10 text-voxora-gold' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                  >
                    <span>{section.label}</span>
                    {isActive ? <span>●</span> : null}
                  </Link>
                );
              })}
            </div>
          </aside>

          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </AdminShell>
  );
}
