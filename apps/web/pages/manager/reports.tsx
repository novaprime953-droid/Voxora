import { ManagerShell } from '../../components/manager/ManagerShell';

const reports = [
  { id: 'RPT-1001', type: 'User report', priority: 'High', assigned: 'Mina', status: 'Open' },
  { id: 'RPT-1002', type: 'Room report', priority: 'Medium', assigned: 'Leo', status: 'Pending' },
];

export default function ManagerReportsPage() {
  return (
    <ManagerShell title="Report Center" description="Review and triage reports, appeals, and escalations." activeHref="/manager/reports">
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
    </ManagerShell>
  );
}
