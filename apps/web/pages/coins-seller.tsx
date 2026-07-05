import { RolePage } from '../components/RolePage';

export default function CoinsSellerPage() {
  return (
    <RolePage
      role="coins-seller"
      title="Coins Seller Panel"
      description="Manage wallet products, coin bundles, and seller payouts with real-time sales insights."
      tasks={['Update coin offers', 'Track wallet sales', 'Manage payouts', 'Review fraud alerts']}
    />
  );
}
