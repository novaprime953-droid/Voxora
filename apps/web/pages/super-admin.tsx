import { RolePage } from '../components/RolePage';

export default function SuperAdminPage() {
  return (
    <RolePage
      role="super-admin"
      title="Super Admin Console"
      description="Highest-level access for security, audit review, and cross-team oversight."
      tasks={['Review security policies', 'Inspect audit trails', 'Manage admin permissions', 'Approve critical reports']}
    />
  );
}
