import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useAuth, logout } from '../lib/useAuth';
import { useUserRole } from '../lib/useUserRole';

const routeLabels: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/owner': 'Owner Panel',
  '/manager': 'Manager Panel',
  '/super-admin': 'Super Admin',
  '/admin': 'Admin Panel',
  '/users': 'User Management',
  '/rooms': 'Room Management',
  '/hosts': 'Host Center',
  '/agency': 'Agency Management',
  '/family': 'Family System',
  '/wallet': 'Wallet & Finance',
  '/gift-store': 'Gift Store',
  '/store': 'Store Management',
  '/vip': 'VIP Center',
  '/events': 'Events Center',
  '/banners': 'Banner Manager',
  '/ranking': 'Rankings',
  '/notifications': 'Notifications',
  '/reports': 'Report Center',
  '/tasks': 'Task Center',
  '/settings': 'Settings',
  '/search': 'Search',
  '/profile': 'Profile',
  '/bd': 'Business Development',
  '/host': 'Host Dashboard',
  '/coins-seller': 'Coins Seller',
};

const mockNotifications = [
  { id: 1, text: 'New report submitted by user #4821', time: '2m ago', type: 'report', unread: true },
  { id: 2, text: 'Agency "StarLight" approved', time: '15m ago', type: 'agency', unread: true },
  { id: 3, text: 'Withdrawal request #992 pending', time: '1h ago', type: 'finance', unread: true },
  { id: 4, text: 'Room "Galaxy Lounge" flagged', time: '2h ago', type: 'room', unread: false },
  { id: 5, text: 'New VIP user registered', time: '3h ago', type: 'vip', unread: false },
];

const typeColors: Record<string, string> = {
  report: 'bg-red-500/20 text-red-400',
  agency: 'bg-purple-500/20 text-purple-400',
  finance: 'bg-voxora-gold/20 text-voxora-gold',
  room: 'bg-blue-500/20 text-blue-400',
  vip: 'bg-voxora-glow/20 text-voxora-glow',
};

interface TopbarProps {
  onMenuToggle?: () => void;
}

export function Topbar({ onMenuToggle }: TopbarProps) {
  const { user, loading } = useAuth();
  const { role } = useUserRole(user ?? null);
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [search, setSearch] = useState('');

  const pageLabel = routeLabels[router.pathname] ?? 'Voxora';
  const unreadCount = mockNotifications.filter((n) => n.unread).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/search?q=${encodeURIComponent(search.trim())}`);
  };

  return (
    <header
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 px-6 border-b border-white/5"
      style={{ background: 'rgba(7,11,23,0.95)', backdropFilter: 'blur(20px)' }}
    >
      {/* Mobile menu */}
      <button
        onClick={onMenuToggle}
        className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/5 hover:text-white lg:hidden"
      >
        ☰
      </button>

      {/* Breadcrumb */}
      <div className="hidden items-center gap-2 text-sm lg:flex">
        <span className="text-slate-600">Voxora</span>
        <span className="text-slate-700">/</span>
        <span className="font-medium text-white">{pageLabel}</span>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mx-auto flex max-w-md flex-1 items-center">
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users, rooms, reports…"
            className="input-field pl-9 pr-4 h-9 text-xs"
          />
        </div>
      </form>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <span className="text-base">🔔</span>
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="absolute right-0 top-12 w-80 rounded-3xl border border-white/8 shadow-premium animate-slide-up overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0f1629 0%, #070b17 100%)' }}
            >
              <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                <p className="text-sm font-semibold text-white">Notifications</p>
                <span className="badge badge-red">{unreadCount} new</span>
              </div>
              <div className="max-h-72 overflow-y-auto scrollbar-hide">
                {mockNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`flex gap-3 border-b border-white/5 px-4 py-3 transition hover:bg-white/3 ${n.unread ? 'bg-white/2' : ''}`}
                  >
                    <span className={`mt-0.5 rounded-lg px-1.5 py-0.5 text-xs ${typeColors[n.type]}`}>
                      {n.type[0].toUpperCase()}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-200 leading-relaxed">{n.text}</p>
                      <p className="mt-1 text-xs text-slate-600">{n.time}</p>
                    </div>
                    {n.unread && <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-voxora-glow" />}
                  </div>
                ))}
              </div>
              <div className="border-t border-white/5 px-4 py-3">
                <Link
                  href="/notifications"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-voxora-glow hover:underline"
                >
                  View all notifications →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
            className="flex h-9 items-center gap-2 rounded-2xl border border-white/8 bg-white/5 px-3 transition hover:bg-white/8"
          >
            <div className="h-6 w-6 rounded-full bg-voxora-gold/20 ring-1 ring-voxora-gold/30" />
            {!loading && (
              <span className="hidden text-xs font-medium text-white sm:block">
                {user?.email?.split('@')[0] ?? 'Admin'}
              </span>
            )}
            <span className="text-slate-500 text-xs">▾</span>
          </button>

          {showUserMenu && (
            <div
              className="absolute right-0 top-12 w-52 rounded-3xl border border-white/8 shadow-premium animate-slide-up overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0f1629 0%, #070b17 100%)' }}
            >
              <div className="border-b border-white/5 px-4 py-3">
                <p className="text-xs font-semibold text-white">{user?.email ?? 'admin@voxora.app'}</p>
                <p className="mt-0.5 text-xs text-slate-500 capitalize">{role ?? 'Staff'}</p>
              </div>
              {[
                { label: 'Profile', href: '/profile' },
                { label: 'Settings', href: '/settings' },
                { label: 'Help Center', href: '/help-center' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setShowUserMenu(false)}
                  className="block px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-white/5">
                <button
                  onClick={() => { logout(); setShowUserMenu(false); }}
                  className="block w-full px-4 py-2.5 text-left text-sm text-red-400 transition hover:bg-red-500/5"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
