import { useState } from 'react';
import { AdminShell } from '../components/AdminShell';

const CHANNELS = ['Push Notification', 'In-App Banner', 'Email', 'SMS'];
const AUDIENCES = ['All Users', 'VIP Users', 'Hosts', 'Agencies', 'By Country', 'By Role', 'Single User'];

export default function NotificationsPage() {
  const [channel, setChannel] = useState('Push Notification');
  const [audience, setAudience] = useState('All Users');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  return (
    <AdminShell title="Notifications" description="Compose and send push notifications, banners, emails, and broadcasts.">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Compose */}
        <div
          className="rounded-3xl border border-white/8 p-6"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          <p className="section-label mb-4">Compose Notification</p>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs text-slate-400">Channel</label>
              <div className="flex flex-wrap gap-2">
                {CHANNELS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setChannel(c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      channel === c
                        ? 'bg-voxora-gold/15 text-voxora-gold border border-voxora-gold/30'
                        : 'border border-white/8 text-slate-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs text-slate-400">Target Audience</label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="input-field"
              >
                {AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs text-slate-400">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Notification title…"
                className="input-field"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-slate-400">Message</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your message here…"
                rows={4}
                className="input-field resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button className="btn-gold px-6 py-2.5">Send Now</button>
              <button className="btn-ghost px-6 py-2.5">Schedule</button>
              <button className="btn-ghost px-6 py-2.5">Preview</button>
            </div>
          </div>
        </div>

        {/* Recent */}
        <div
          className="rounded-3xl border border-white/8 p-6"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
        >
          <p className="section-label mb-4">Recent Broadcasts</p>
          <div className="space-y-3">
            {[
              { title: 'Summer Glow Event Live!', audience: 'All Users', time: '2h ago', status: 'sent' },
              { title: 'VIP Exclusive Rewards', audience: 'VIP Users', time: '1d ago', status: 'sent' },
              { title: 'New Gift Pack Available', audience: 'All Users', time: '2d ago', status: 'sent' },
              { title: 'Host Training Session', audience: 'Hosts', time: '3d ago', status: 'sent' },
              { title: 'System Maintenance Notice', audience: 'All Users', time: '5d ago', status: 'sent' },
            ].map((n, i) => (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/3 p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-white">{n.title}</p>
                  <span className="badge badge-green text-xs shrink-0">{n.status}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{n.audience} · {n.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
