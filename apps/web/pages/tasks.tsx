import { RolePage } from '../components/RolePage';

export default function TasksPage() {
  return (
    <RolePage
      role="admin"
      title="Tasks"
      description="Coordinate operations, reminders, and staff follow-ups from one place."
      tasks={['Review daily tasks', 'Assign follow-ups', 'Track completion', 'Escalate blockers']}
    />
  );
}
