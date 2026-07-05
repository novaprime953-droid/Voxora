import { RolePage } from '../components/RolePage';

export default function BdPage() {
  return (
    <RolePage
      role="bd"
      title="Business Development"
      description="Partnership and growth operations for campaigns, enterprise customers, and monetization."
      tasks={['Manage partner deals', 'Launch campaign promos', 'Track referral performance', 'Coordinate agency offers']}
    />
  );
}

