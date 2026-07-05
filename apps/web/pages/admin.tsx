import { RolePage } from '../components/RolePage';

export default function AdminPage() {
  return (
    <RolePage
      role="admin"
      title="Admin Workspace"
      description="Admin tools for content moderation, user support, and platform health."
      tasks={['Resolve reports', 'Manage banners', 'Oversee event flows', 'Audit user accounts']}
    />
  );
}

