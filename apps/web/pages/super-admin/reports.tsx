import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const reports = [
  { id: 'REP-501', type: 'Harassment', priority: 'High', assigned: 'Mina', status: 'Open' },
  { id: 'REP-502', type: 'Fake Account', priority: 'Medium', assigned: 'Leo', status: 'Pending' },
];

export default function SuperAdminReportsPage() {
  return (
    <SuperAdminShell title="Report Center" description="Work through user, room, host, scam, fraud, harassment, and other platform reports." activeHref="/super-admin/reports">
      <div className="glass p-6">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Priority</th>
                <th>Assigned</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.type}</td>
                  <td>{report.priority}</td>
                  <td>{report.assigned}</td>
                  <td><span className={`badge ${report.status === 'Open' ? 'badge-red' : 'badge-orange'}`}>{report.status}</span></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-ghost px-3 py-1.5 text-xs">Resolve</button>
                      <button className="btn-gold px-3 py-1.5 text-xs">Escalate</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SuperAdminShell>
  );
}
