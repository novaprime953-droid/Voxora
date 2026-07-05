import Link from 'next/link';

const items = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Owner', href: '/owner' },
  { label: 'Manager', href: '/manager' },
  { label: 'Super Admin', href: '/super-admin' },
  { label: 'Admin', href: '/admin' },
  { label: 'BD', href: '/bd' },
  { label: 'Agency', href: '/agency' },
  { label: 'Host', href: '/host' },
  { label: 'Coins Seller', href: '/coins-seller' },
  { label: 'Users', href: '/users' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Wallet', href: '/wallet' },
  { label: 'VIP', href: '/vip' },
  { label: 'Gift Store', href: '/gift-store' },
  { label: 'Events', href: '/events' },
  { label: 'Tasks', href: '/tasks' },
  { label: 'Families', href: '/family' },
  { label: 'Hosts', href: '/hosts' },
  { label: 'Ranking', href: '/ranking' },
  { label: 'Search', href: '/search' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Reports', href: '/reports' },
  { label: 'Settings', href: '/settings' },
  { label: 'Profile', href: '/profile' },
  { label: 'Store', href: '/store' },
  { label: 'Banners', href: '/banners' },
];

export function Sidebar() {
  return (
    <aside className="hidden w-full max-w-[280px] shrink-0 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-premium lg:block">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-voxora-glow">Owner menu</p>
        <p className="mt-3 text-xl font-semibold text-white">Control panels</p>
      </div>
      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-voxora-gold/40 hover:bg-white/10"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
