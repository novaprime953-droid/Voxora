import { useState } from 'react';
import { AdminShell } from '../components/AdminShell';

const TABS = ['Security', 'Permissions', 'System', 'Feature Flags', 'Audit Logs', 'Maintenance'];

const featureFlags = [
  { key: 'pk_battles', label: 'PK Battles', desc: 'Enable PK battle mode between hosts', enabled: true },
  { key: 'mini_games', label: 'Mini Games', desc: 'In-room mini games for audience', enabled: true },
  { key: 'lucky_wheel', label: 'Lucky Wheel', desc: 'Daily lucky wheel for users', enabled: false },
  { key: 'ai_moderation', label: 'AI Moderation', desc: 'Automatic content moderation via Gemini', enabled: true },
  { key: 'kyc_required', label: 'KYC Required', desc: 'Require identity verification for hosts', enabled: false },
  { key: 'gift_animations', label: 'Gift Animations', desc: 'Full-screen gift animations in rooms', enabled: true },
  { key: 'vip_rooms', label: 'VIP Rooms', desc: 'Exclusive rooms for VIP users only', enabled: true },
  { key: 'referral_program', label: 'Referral Program', desc: 'User referral rewards system', enabled: false },
];

const auditLogs = [
  { id: 1, action: 'User banned', actor: 'super-admin@voxora.app', target: 'user #4821', time: '2m ago', severity: 'danger' },
  { id: 2, action: 'Role changed', actor: 'owner@voxora.app', target: 'user #1102 → admin', time: '15m ago', severity: 'warning' },
  { id: 3, action: 'Event created', actor: 'manager@voxora.app', target: 'Summer Glow Season', time: '1h ago', severity: 'info' },
  { id: 4, action: 'Agency approved', actor: 'bd@voxora.app', target: 'StarLight Agency', time: '2h ago', severity: 'success' },
  { id: 5, action: 'System config updated', actor: 'owner@voxora.app', target: 'max_room_capacity=500', time: '3h ago', severity: 'warning' },
  { id: 6, action: 'Withdrawal approved', actor: 'finance@voxora.app', target: 'tx #992 $240', time: '4h ago', severity: 'success' },
];

const severityDot: Record<string, string> = {
  danger: 'bg-red-400',
  warning: 'bg-voxora-gold',
  info: 'bg-blue-400',
  success: 'bg-green-400',
};

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${enabled ? 'bg-voxora-gold' : 'bg-white/10'}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Security');
  const [flags, setFlags] = useState(featureFlags);
  const [maintenance, setMaintenance] = useState(false);

  const toggleFlag = (key: string) => {
    setFlags((prev) => prev.map((f) => f.key === key ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <AdminShell title="Settings" description="Platform configuration, security, permissions, and system management.">
      <div className="space-y-4">
        {/* Tabs */}
        <div
          className="rounded-3xl border border-white/8 p-1.5"
          style={{ background: 'rgba(255,255,255,0.03)' }}
        >
          <div className="flex flex-wrap gap-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-voxora-gold text-slate-950 shadow-gold-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Security */}
        {activeTab === 'Security' && (
          <div className="grid gap-4 lg:grid-cols-2 animate-fade-in">
            {[
              { title: 'Two-Factor Authentication', desc: 'Require 2FA for all admin accounts', enabled: true },
              { title: 'Session Timeout', desc: 'Auto-logout after 30 minutes of inactivity', enabled: true },
              { title: 'IP Whitelist', desc: 'Restrict admin access to approved IPs only', enabled: false },
              { title: 'Login Notifications', desc: 'Email alert on new admin login', enabled: true },
              { title: 'Device Management', desc: 'Track and manage authorized devices', enabled: true },
              { title: 'Brute Force Protection', desc: 'Lock account after 5 failed attempts', enabled: true },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 rounded-3xl border border-white/8 p-5"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
              >
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                </div>
                <ToggleSwitch enabled={item.enabled} onChange={() => {}} />
              </div>
            ))}
          </div>
        )}

        {/* Permissions */}
        {activeTab === 'Permissions' && (
          <div
            className="rounded-3xl border border-white/8 p-6 animate-fade-in"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
          >
            <p className="section-label mb-4">Role Permission Matrix</p>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr className="border-b border-white/5">
                    <th>Permission</th>
                    <th>Owner</th>
                    <th>Manager</th>
                    <th>Super Admin</th>
                    <th>Admin</th>
                    <th>BD</th>
                    <th>Host</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Ban users', true, true, true, true, false, false],
                    ['Delete accounts', true, false, false, false, false, false],
                    ['Manage revenue', true, true, false, false, false, false],
                    ['Create events', true, true, true, true, true, false],
                    ['Manage agencies', true, true, true, false, true, false],
                    ['System config', true, false, false, false, false, false],
                    ['View audit logs', true, true, true, false, false, false],
                    ['Manage rooms', true, true, true, true, false, true],
                  ].map(([perm, ...roles]) => (
                    <tr key={String(perm)}>
                      <td className="font-medium text-white">{perm}</td>
                      {(roles as boolean[]).map((granted, i) => (
                        <td key={i}>
                          <span className={granted ? 'text-green-400' : 'text-slate-700'}>
                            {granted ? '✓' : '✕'}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* System */}
        {activeTab === 'System' && (
          <div className="grid gap-4 lg:grid-cols-2 animate-fade-in">
            {[
              { label: 'Max Room Capacity', value: '500', type: 'number' },
              { label: 'Max Seats per Room', value: '20', type: 'number' },
              { label: 'Coin Exchange Rate', value: '100', type: 'number' },
              { label: 'Withdrawal Min Amount', value: '50', type: 'number' },
              { label: 'Session Duration (min)', value: '30', type: 'number' },
              { label: 'Max Upload Size (MB)', value: '10', type: 'number' },
            ].map((field) => (
              <div
                key={field.label}
                className="rounded-3xl border border-white/8 p-5"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
              >
                <label className="mb-2 block text-xs text-slate-400">{field.label}</label>
                <input
                  type={field.type}
                  defaultValue={field.value}
                  className="input-field"
                />
              </div>
            ))}
            <div className="lg:col-span-2 flex justify-end">
              <button className="btn-gold px-6 py-2.5">Save System Config</button>
            </div>
          </div>
        )}

        {/* Feature Flags */}
        {activeTab === 'Feature Flags' && (
          <div className="grid gap-3 sm:grid-cols-2 animate-fade-in">
            {flags.map((flag) => (
              <div
                key={flag.key}
                className="flex items-center justify-between gap-4 rounded-3xl border border-white/8 p-5"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
              >
                <div>
                  <p className="text-sm font-medium text-white">{flag.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{flag.desc}</p>
                </div>
                <ToggleSwitch enabled={flag.enabled} onChange={() => toggleFlag(flag.key)} />
              </div>
            ))}
          </div>
        )}

        {/* Audit Logs */}
        {activeTab === 'Audit Logs' && (
          <div
            className="rounded-3xl border border-white/8 overflow-hidden animate-fade-in"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
          >
            <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
              <p className="section-label">Recent Actions</p>
              <button className="btn-ghost text-xs px-4 py-2">Export Logs</button>
            </div>
            <div className="divide-y divide-white/5">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex items-center gap-4 px-6 py-4 transition hover:bg-white/2">
                  <div className={`h-2 w-2 shrink-0 rounded-full ${severityDot[log.severity]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{log.action}</p>
                    <p className="text-xs text-slate-500">
                      {log.actor} → {log.target}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-600">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Maintenance */}
        {activeTab === 'Maintenance' && (
          <div className="space-y-4 animate-fade-in">
            <div
              className={`rounded-3xl border p-6 ${maintenance ? 'border-red-500/30' : 'border-white/8'}`}
              style={{
                background: maintenance
                  ? 'linear-gradient(135deg, rgba(239,68,68,0.08) 0%, rgba(255,255,255,0.02) 100%)'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-white">Maintenance Mode</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {maintenance
                      ? '⚠ Platform is currently in maintenance mode. Users cannot access the app.'
                      : 'Enable to take the platform offline for maintenance. All users will be notified.'}
                  </p>
                </div>
                <ToggleSwitch enabled={maintenance} onChange={setMaintenance} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: 'Clear Cache', desc: 'Flush all server-side caches', color: '#3b82f6' },
                { label: 'Backup Database', desc: 'Create a full database snapshot', color: '#22c55e' },
                { label: 'Restart Services', desc: 'Restart all background workers', color: '#f97316' },
                { label: 'Purge CDN', desc: 'Clear all CDN cached assets', color: '#a855f7' },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex items-center gap-4 rounded-3xl border border-white/8 p-5 text-left transition hover:border-white/15 hover:bg-white/3"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm"
                    style={{ background: `${action.color}15`, color: action.color }}
                  >
                    ▶
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{action.label}</p>
                    <p className="text-xs text-slate-500">{action.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
