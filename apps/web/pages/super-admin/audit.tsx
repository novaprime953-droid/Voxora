import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const logs = [
  { id: 'AUD-1', actor: 'System', action: 'Broadcast sent', timestamp: '2m ago' },
  { id: 'AUD-2', actor: 'Mina', action: 'Account suspension confirmed', timestamp: '18m ago' },
];

export default function SuperAdminAuditPage() {
  return (
    <SuperAdminShell title="Audit Logs" description="Review immutable operational history and critical admin events." activeHref="/super-admin/audit">
      <div className="glass p-6">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{log.actor}</td>
                  <td>{log.action}</td>
                  <td>{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SuperAdminShell>
  );
}
