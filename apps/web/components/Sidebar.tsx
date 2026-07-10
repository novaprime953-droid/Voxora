import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useAuth } from '../lib/useAuth';
import { useUserRole } from '../lib/useUserRole';

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: '⬡' },
      { label: 'Analytics', href: '/analytics', icon: '◈' },
      { label: 'Live Monitor', href: '/live', icon: '◉', badge: 'Live', badgeColor: 'green' },
    ],
  },
  {
    label: 'Management',
    items: [
      { label: 'Users', href: '/users', icon: '◎' },
      { label: 'Rooms', href: '/rooms', icon: '◫' },
      { label: 'Hosts', href: '/hosts', icon: '◆' },
      { label: 'Agencies', href: '/agency', icon: '◇' },
      { label: 'Families', href: '/family', icon: '◈' },
    ],
  },
  {
    label: 'Economy',
    items: [
      { label: 'Wallet', href: '/wallet', icon: '◈' },
      { label: 'Gift Store', href: '/gift-store', icon: '◉' },
      { label: 'Store', href: '/store', icon: '◫' },
      { label: 'VIP Center', href: '/vip', icon: '◆', badge: 'VIP', badgeColor: 'gold' },
      { label: 'Coins Seller', href: '/coins-seller', icon: '◇' },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Events', href: '/events', icon: '◉' },
      { label: 'Banners', href: '/banners', icon: '◫' },
      { label: 'Ranking', href: '/ranking', icon: '◆' },
      { label: 'Notifications', href: '/notifications', icon: '◎' },
    ],
  },
  {
    label: 'Moderation',
    items: [
      { label: 'Reports', href: '/reports', icon: '◈', badge: '12', badgeColor: 'red' },
      { label: 'Tasks', href: '/tasks', icon: '◇' },
      { label: 'Search', href: '/search', icon: '◎' },
    ],
  },
  {
    label: 'Roles',
    items: [
      { label: 'Owner', href: '/owner', icon: '◆', badge: 'Owner', badgeColor: 'gold' },
      { label: 'Manager', href: '/manager', icon: '◇' },
      { label: 'Super Admin', href: '/super-admin', icon: '◉' },
      { label: 'Admin', href: '/admin', icon: '◎' },
      { label: 'BD Director', href: '/bd', icon: '◈' },
      { label: 'Host Panel', href: '/host', icon: '◫' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Settings', href: '/settings', icon: '◎' },
      { label: 'Help Center', href: '/help-center', icon: '◇' },
      { label: 'Profile', href: '/profile', icon: '◉' },
    ],
  },
];

const badgeClasses: Record<string, string> = {
  gold: 'bg-voxora-gold/15 text-voxora-gold',
  green: 'bg-green-500/15 text-green-400',
  red: 'bg-red-500/15 text-red-400',
  blue: 'bg-blue-500/15 text-blue-400',
  purple: 'bg-purple-500/15 text-purple-400',
};

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { role } = useUserRole(user ?? null);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(['Overview', 'Management', 'Economy'])
  );

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  return (
    <aside
      className={`flex h-full flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-[260px]'
      }`}
      style={{
        background: 'linear-gradient(180deg, #0d1120 0%, #070b17 100%)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center gap-3 px-4 border-b border-white/5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-slate-950 font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #f4c430 0%, #c9a227 100%)' }}
        >
          V
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-sm font-bold text-white leading-none">Voxora</p>
            <p className="text-xs text-slate-500 mt-0.5">Management Panel</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-white/5 hover:text-white"
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide px-2 py-3 space-y-1">
        {navGroups.map((group) => {
          const isExpanded = expandedGroups.has(group.label);
          return (
            <div key={group.label}>
              {!collapsed && (
                <button
                  onClick={() => toggleGroup(group.label)}
                  className="flex w-full items-center justify-between px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600 hover:text-slate-400 transition-colors"
                >
                  {group.label}
                  <span className="text-slate-700">{isExpanded ? '▾' : '▸'}</span>
                </button>
              )}
              {(isExpanded || collapsed) && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = router.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        title={collapsed ? item.label : undefined}
                        className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all duration-200 ${
                          isActive
                            ? 'text-voxora-gold'
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        }`}
                        style={
                          isActive
                            ? {
                                background: 'rgba(244,196,48,0.08)',
                                boxShadow: 'inset 0 0 0 1px rgba(244,196,48,0.15)',
                              }
                            : undefined
                        }
                      >
                        <span className={`shrink-0 text-base ${isActive ? 'text-voxora-gold' : 'text-slate-600'}`}>
                          {item.icon}
                        </span>
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{item.label}</span>
                            {item.badge && (
                              <span
                                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                                  badgeClasses[item.badgeColor ?? 'blue'] ?? badgeClasses.blue
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="shrink-0 border-t border-white/5 p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white/3 px-3 py-2.5">
            <div className="h-8 w-8 shrink-0 rounded-full bg-voxora-gold/20 ring-1 ring-voxora-gold/30" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">{user?.email?.split('@')[0] ?? 'Admin'}</p>
              <p className="truncate text-xs text-slate-500 capitalize">{role ?? 'Staff'}</p>
            </div>
            <Link href="/settings" className="text-slate-500 hover:text-white transition-colors text-sm">⚙</Link>
          </div>
        </div>
      )}
    </aside>
  );
}
