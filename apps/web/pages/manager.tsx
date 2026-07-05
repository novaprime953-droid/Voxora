import { RolePage } from '../components/RolePage';

export default function ManagerPage() {
  return (
    <RolePage
      role="manager"
      title="Manager Panel"
      description="Operations and moderation tools for team leads, room control, and business workflows."
      tasks={['Approve room requests', 'Monitor active sessions', 'Manage hosts and talent', 'Track campaign performance']}
    />
  );
}
