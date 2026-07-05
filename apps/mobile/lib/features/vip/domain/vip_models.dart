class VipTier {
  const VipTier({
    required this.level,
    required this.name,
    required this.price,
    required this.benefits,
  });

  final int level;
  final String name;
  final String price;
  final List<String> benefits;
}

const voxoraVipTiers = [
  VipTier(
    level: 1,
    name: 'Voxora Silver',
    price: '\$4.99/mo',
    benefits: ['Silver profile frame', '1.2x XP', 'Priority room reactions'],
  ),
  VipTier(
    level: 2,
    name: 'Voxora Royal',
    price: '\$9.99/mo',
    benefits: ['Animated frame', 'Entry animation', '1.5x XP', 'VIP badge'],
  ),
  VipTier(
    level: 3,
    name: 'Voxora Legend',
    price: '\$19.99/mo',
    benefits: ['Legend aura', 'Gift discount', '2x XP', 'Featured profile'],
  ),
];
