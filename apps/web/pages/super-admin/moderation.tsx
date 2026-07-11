import { SuperAdminShell } from '../../components/superadmin/SuperAdminShell';

const items = [
  { id: 'MOD-101', subject: 'Profanity in room', severity: 'High', action: 'Mute 24h', reviewer: 'Jules' },
  { id: 'MOD-102', subject: 'Fake identity', severity: 'Critical', action: 'Hold review', reviewer: 'Mina' },
];

export default function SuperAdminModerationPage() {
  return (
    <SuperAdminShell title="Moderation Center" description="Coordinate enforcement actions, warnings, escalations, and review queues." activeHref="/super-admin/moderation">
      <div className="glass p-6">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Subject</th>
                <th>Severity</th>
                <th>Action</th>
                <th>Reviewer</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.subject}</td>
                  <td><span className={`badge ${item.severity === 'Critical' ? 'badge-red' : 'badge-orange'}`}>{item.severity}</span></td>
                  <td>{item.action}</td>
                  <td>{item.reviewer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SuperAdminShell>
  );
}
