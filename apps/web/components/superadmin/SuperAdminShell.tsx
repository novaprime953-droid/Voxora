import { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { AdminShell } from '../AdminShell';

const sections = [
  { label: 'Dashboard', href: '/super-admin' },
  { label: 'Users', href: '/super-admin/users' },
  { label: 'Rooms', href: '/super-admin/rooms' },
  { label: 'Reports', href: '/super-admin/reports' },
  { label: 'Moderation', href: '/super-admin/moderation' },
  { label: 'Content Review', href: '/super-admin/content' },
  { label: 'Verification', href: '/super-admin/verification' },
  { label: 'VIP', href: '/super-admin/vip' },
  { label: 'Hosts', href: '/super-admin/hosts' },
  { label: 'Agencies', href: '/super-admin/agencies' },
  { label: 'Events', href: '/super-admin/events' },
  { label: 'Announcements', href: '/super-admin/announcements' },
  { label: 'Security', href: '/super-admin/security' },
  { label: 'Fraud Center', href: '/super-admin/fraud' },
  { label: 'Analytics', href: '/super-admin/analytics' },
  { label: 'Support', href: '/super-admin/support' },
  { label: 'Audit Logs', href: '/super-admin/audit' },
  { label: 'Settings', href: '/super-admin/settings' },
];

interface SuperAdminShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  activeHref?: string;
}

export function SuperAdminShell({ title, description, children, activeHref }: SuperAdminShellProps) {
  const router = useRouter();
  const current = activeHref ?? router.pathname;

  const breadcrumbs = useMemo(() => {
    const match = sections.find((section) => section.href === current);
    return match ? [match.label] : [title];
  }, [current, title]);

  return (
    <AdminShell title={title} description={description} role="super admin">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-slate-300">{breadcrumbs.join(' / ')}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost">Export Queue</button>
            <button className="btn-gold">Emergency Action</button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="glass p-4 lg:sticky lg:top-24 lg:h-fit">
            <p className="section-label mb-3">Moderation Areas</p>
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
