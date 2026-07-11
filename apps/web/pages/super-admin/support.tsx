import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const tickets = [
  { id: 'T-9001', title: 'Account recovery issue', status: 'Open' },
  { id: 'T-9002', title: 'Payment dispute', status: 'Pending' },
];

export default function SuperAdminSupportPage() {
  return (
    <SuperAdminShell title="Support Center" description="Coordinate escalations, account recovery, and sensitive user support workflows." activeHref="/super-admin/support">
      <div className="glass p-6">
        <div className="grid gap-3">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{ticket.title}</p>
                  <p className="text-sm text-slate-500">{ticket.id}</p>
                </div>
                <span className={`badge ${ticket.status === 'Open' ? 'badge-red' : 'badge-orange'}`}>{ticket.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SuperAdminShell>
  );
}
