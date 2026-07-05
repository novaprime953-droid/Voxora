import { RolePage } from '../components/RolePage';

export default function HostPage() {
  return (
    <RolePage
      role="host"
      title="Host Control Room"
      description="Live room management for hosts, event coordination, and audience engagement."
      tasks={['Start rooms', 'Approve speaker requests', 'Manage promotions', 'Monitor live analytics']}
    />
  );
}
