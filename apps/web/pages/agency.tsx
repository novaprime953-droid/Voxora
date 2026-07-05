import { RolePage } from '../components/RolePage';

export default function AgencyPage() {
  return (
    <RolePage
      role="agency"
      title="Agency Dashboard"
      description="Agency tools for talent portfolios, family networks, and partner operations."
      tasks={['Manage talent families', 'Track agency bookings', 'Review partner contracts', 'Monitor VIP campaigns']}
    />
  );
}
