import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const fraudSignals = [
  { id: 'F-1001', actor: 'A. Chen', signal: 'Multi-account pattern', severity: 'High' },
  { id: 'F-1002', actor: 'R. Brooks', signal: 'Chargeback cluster', severity: 'Medium' },
];

export default function SuperAdminFraudPage() {
  return (
    <SuperAdminShell title="Fraud Center" description="Track suspicious behavior, account clusters, chargeback signals, and fraud investigation status." activeHref="/super-admin/fraud">
      <div className="glass p-6">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Actor</th>
                <th>Signal</th>
                <th>Severity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {fraudSignals.map((signal) => (
                <tr key={signal.id}>
                  <td>{signal.id}</td>
                  <td>{signal.actor}</td>
                  <td>{signal.signal}</td>
                  <td><span className={`badge ${signal.severity === 'High' ? 'badge-red' : 'badge-orange'}`}>{signal.severity}</span></td>
                  <td><button className="btn-gold px-3 py-1.5 text-xs">Investigate</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SuperAdminShell>
  );
}
