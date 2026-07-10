import { useMemo } from 'react';
import { AdminShell } from './AdminShell';
import { DashboardMetrics } from './DashboardMetrics';

interface Permission {
  label: string;
  granted: boolean;
}

interface RoleConfig {
  intro: string;
  color: string;
  permissions: Permission[];
  quickActions: string[];
}

const roleConfigs: Record<string, RoleConfig> = {
  owner: {
    intro: 'Unlimited platform authority. Full access to every system, configuration, and user.',
    color: '#f4c430',
    permissions: [
      { label: 'Manage all users', granted: true },
      { label: 'Delete any account', granted: true },
      { label: 'Configure system', granted: true },
      { label: 'Manage revenue', granted: true },
      { label: 'Access developer tools', granted: true },
      { label: 'Enable maintenance mode', granted: true },
      { label: 'Manage APIs', granted: true },
      { label: 'View all audit logs', granted: true },
    ],
    quickActions: ['Create Manager', 'System Config', 'Revenue Report', 'Audit Logs', 'Feature Flags', 'Maintenance Mode'],
  },
  manager: {
    intro: 'Daily operations oversight. Supervise admins, approve agencies, manage hosts and events.',
    color: '#a855f7',
    permissions: [
      { label: 'Manage daily operations', granted: true },
      { label: 'Supervise admins', granted: true },
      { label: 'Approve agencies', granted: true },
      { label: 'Create events', granted: true },
      { label: 'Delete Owner account', granted: false },
      { label: 'Change Owner permissions', granted: false },
      { label: 'Access developer tools', granted: false },
      { label: 'Configure system', granted: false },
    ],
    quickActions: ['Approve Agency', 'Create Event', 'Manage Hosts', 'View Reports', 'Send Notification'],
  },
  'super-admin': {
    intro: 'System-wide moderation and security. User bans, fraud detection, and content oversight.',
    color: '#49f0e6',
    permissions: [
      { label: 'Ban any user', granted: true },
      { label: 'Manage rooms', granted: true },
      { label: 'Fraud detection', granted: true },
      { label: 'Security monitoring', granted: true },
      { label: 'Appeal review', granted: true },
      { label: 'Manage revenue', granted: false },
      { label: 'Delete Owner account', granted: false },
      { label: 'Configure system', granted: false },
    ],
    quickActions: ['Ban User', 'Review Appeal', 'Security Alert', 'Fraud Report', 'Content Review'],
  },
  admin: {
    intro: 'User and room management. Mute, kick, ban, and handle disputes.',
    color: '#3b82f6',
    permissions: [
      { label: 'Manage users', granted: true },
      { label: 'Manage rooms', granted: true },
      { label: 'Temporary ban', granted: true },
      { label: 'Review reports', granted: true },
      { label: 'Permanent ban', granted: false },
      { label: 'Manage revenue', granted: false },
      { label: 'System config', granted: false },
      { label: 'Delete accounts', granted: false },
    ],
    quickActions: ['Mute User', 'Kick from Room', 'Temp Ban', 'Review Report', 'Approve Room Name'],
  },
  bd: {
    intro: 'Business development, partnerships, agencies, and revenue growth campaigns.',
    color: '#22c55e',
    permissions: [
      { label: 'Manage partnerships', granted: true },
      { label: 'Manage agencies', granted: true },
      { label: 'Create campaigns', granted: true },
      { label: 'View revenue reports', granted: true },
      { label: 'Ban users', granted: false },
      { label: 'System config', granted: false },
      { label: 'Manage moderation', granted: false },
      { label: 'Delete accounts', granted: false },
    ],
    quickActions: ['New Partnership', 'Create Campaign', 'Agency Onboard', 'Revenue Report', 'Referral Program'],
  },
  agency: {
    intro: 'Agency workspace for talent management, host recruitment, and performance tracking.',
    color: '#f97316',
    permissions: [
      { label: 'Create agency', granted: true },
      { label: 'Manage hosts', granted: true },
      { label: 'Track host income', granted: true },
      { label: 'Agency payouts', granted: true },
      { label: 'Ban users', granted: false },
      { label: 'Manage other agencies', granted: false },
      { label: 'System config', granted: false },
      { label: 'Revenue management', granted: false },
    ],
    quickActions: ['Add Host', 'Payout Request', 'Performance Report', 'Schedule Session', 'Recruit Host'],
  },
  host: {
    intro: 'Live room management, events, gifts, and audience engagement tools.',
    color: '#ff5ec4',
    permissions: [
      { label: 'Create rooms', granted: true },
      { label: 'Schedule events', granted: true },
      { label: 'Receive gifts', granted: true },
      { label: 'Manage co-hosts', granted: true },
      { label: 'Ban users', granted: false },
      { label: 'Manage other rooms', granted: false },
      { label: 'System config', granted: false },
      { label: 'Revenue management', granted: false },
    ],
    quickActions: ['Start Room', 'Schedule Event', 'PK Battle', 'Mini Game', 'Gift Settings'],
  },
  'coins-seller': {
    intro: 'Coin sales, recharge management, payment verification, and wallet operations.',
    color: '#f4c430',
    permissions: [
      { label: 'Sell coins', granted: true },
      { label: 'Manual recharge', granted: true },
      { label: 'Payment verification', granted: true },
      { label: 'Transaction reports', granted: true },
      { label: 'Ban users', granted: false },
      { label: 'Manage rooms', granted: false },
      { label: 'System config', granted: false },
      { label: 'Manage other sellers', granted: false },
    ],
    quickActions: ['Manual Recharge', 'Verify Payment', 'Transaction Log', 'Commission Report', 'Wallet Adjust'],
  },
};

interface RolePageProps {
  role: string;
  title: string;
  description: string;
  tasks: string[];
}

export function RolePage({ role, title, description, tasks }: RolePageProps) {
  const config = useMemo(() => roleConfigs[role] ?? {
    intro: 'Role-based workspace with secure admin tools.',
    color: '#49f0e6',
    permissions: [],
    quickActions: [],
  }, [role]);

  return (
    <AdminShell title={title} description={description} role={role}>
      <div className="space-y-6">
        {/* Metrics */}
        <DashboardMetrics />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tasks */}
          <div className="lg:col-span-2 space-y-4">
            <div
              className="rounded-3xl border border-white/8 p-6"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
            >
              <p className="section-label mb-4">Role Overview</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">{config.intro}</p>
              <p className="section-label mb-3">Assigned Tasks</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {tasks.map((task) => (
                  <div
                    key={task}
                    className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/3 px-4 py-3 text-sm text-slate-200 transition hover:border-white/10 hover:bg-white/5"
                  >
                    <span style={{ color: config.color }}>◆</span>
                    {task}
                  </div>
                ))}
              </div>
            </div>

            {/* Permission Matrix */}
            {config.permissions.length > 0 && (
              <div
                className="rounded-3xl border border-white/8 p-6"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
              >
                <p className="section-label mb-4">Permission Matrix</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {config.permissions.map((perm) => (
                    <div
                      key={perm.label}
                      className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/3 px-4 py-2.5 text-sm"
                    >
                      <span className={perm.granted ? 'text-green-400' : 'text-red-500/50'}>
                        {perm.granted ? '✓' : '✕'}
                      </span>
                      <span className={perm.granted ? 'text-slate-200' : 'text-slate-600 line-through'}>
                        {perm.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div
              className="rounded-3xl border border-white/8 p-6"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
            >
              <p className="section-label mb-4">Quick Actions</p>
              <div className="space-y-2">
                {config.quickActions.map((action) => (
                  <button
                    key={action}
                    className="flex w-full items-center gap-3 rounded-2xl border border-white/5 bg-white/3 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-white/15 hover:bg-white/8 hover:text-white"
                  >
                    <span style={{ color: config.color }} className="text-xs">▶</span>
                    {action}
                  </button>
                ))}
              </div>
            </div>

            {/* Role badge */}
            <div
              className="rounded-3xl border p-6 text-center"
              style={{
                borderColor: `${config.color}30`,
                background: `linear-gradient(135deg, ${config.color}08 0%, transparent 100%)`,
              }}
            >
              <div
                className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-3xl text-2xl font-bold"
                style={{ background: `${config.color}15`, color: config.color }}
              >
                {role[0].toUpperCase()}
              </div>
              <p className="text-sm font-semibold text-white capitalize">{role.replace('-', ' ')}</p>
              <p className="mt-1 text-xs text-slate-500">Active Role</p>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
