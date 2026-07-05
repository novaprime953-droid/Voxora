import { RolePage } from '../components/RolePage';

export default function OwnerPage() {
  return (
    <RolePage
      role="owner"
      title="Owner Dashboard"
      description="Complete enterprise administration access for platform-wide governance and oversight."
      tasks={['Review audit logs', 'Manage executive roles', 'Approve strategic campaigns', 'Configure system settings']}
    />
  );
}
