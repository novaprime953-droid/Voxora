import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../auth/presentation/controllers/auth_controller.dart';

class StoreScreen extends ConsumerWidget {
  const StoreScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).value;
    return Scaffold(
      appBar: AppBar(title: const Text('Store')),
      body: VoxoraShell(
        padding: const EdgeInsets.all(VoxoraSpacing.lg),
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              VoxoraGlassContainer(
                isGlowing: true,
                child: Row(
                  children: [
                    const Icon(
                      Icons.account_balance_wallet_outlined,
                      color: VoxoraColors.gold,
                      size: 36,
                    ),
                    const SizedBox(width: VoxoraSpacing.lg),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Coin balance', style: VoxoraTypography.caption),
                          Text(
                            '${profile?.coinBalance ?? 0} coins',
                            style: VoxoraTypography.h2,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              Text('Categories', style: VoxoraTypography.h3),
              const SizedBox(height: VoxoraSpacing.md),
              Wrap(
                spacing: VoxoraSpacing.sm,
                runSpacing: VoxoraSpacing.sm,
                children: const [
                  _CategoryChip(label: 'VIP'),
                  _CategoryChip(label: 'Frames'),
                  _CategoryChip(label: 'Vehicles'),
                  _CategoryChip(label: 'Bubbles'),
                  _CategoryChip(label: 'Themes'),
                  _CategoryChip(label: 'Titles'),
                ],
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              for (final item in const [
                _StoreItem(
                  'Royal Halo Frame',
                  'Animated frame • 30 days',
                  '6.99',
                  Icons.auto_awesome_outlined,
                ),
                _StoreItem(
                  'Velvet Jet Vehicle',
                  'Entrance + ride • 15 days',
                  '12.99',
                  Icons.rocket_launch_outlined,
                ),
                _StoreItem(
                  'Aurora Bubble',
                  'Exclusive chat bubble',
                  '4.99',
                  Icons.chat_bubble_outline,
                ),
                _StoreItem(
                  'Moonlight Theme',
                  'Premium profile theme',
                  '9.99',
                  Icons.palette_outlined,
                ),
              ])
                Padding(
                  padding: const EdgeInsets.only(bottom: VoxoraSpacing.md),
                  child: VoxoraGlassContainer(
                    padding: const EdgeInsets.all(VoxoraSpacing.md),
                    child: Row(
                      children: [
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: VoxoraColors.electricCyan.withValues(
                              alpha: 0.16,
                            ),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: Icon(
                            item.icon,
                            color: VoxoraColors.electricCyan,
                          ),
                        ),
                        const SizedBox(width: VoxoraSpacing.md),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(item.title, style: VoxoraTypography.h3),
                              Text(
                                item.subtitle,
                                style: VoxoraTypography.caption,
                              ),
                            ],
                          ),
                        ),
                        Column(
                          children: [
                            Text(item.price, style: VoxoraTypography.label),
                            const SizedBox(height: VoxoraSpacing.xs),
                            VoxoraButton(
                              text: 'Buy',
                              style: VoxoraButtonStyle.secondary,
                              onPressed: () {},
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              const SizedBox(height: VoxoraSpacing.xl),
              VoxoraGlassContainer(
                padding: const EdgeInsets.all(VoxoraSpacing.lg),
                child: Text(
                  'Inventory and purchases sync in real time once the backend confirms the order. The app uses server-verified pricing and delivery events for premium items.',
                  style: VoxoraTypography.bodyMedium,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _CategoryChip extends StatelessWidget {
  const _CategoryChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: VoxoraSpacing.md,
        vertical: VoxoraSpacing.sm,
      ),
      decoration: BoxDecoration(
        color: VoxoraColors.glass,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: VoxoraColors.glassStroke),
      ),
      child: Text(label, style: VoxoraTypography.caption),
    );
  }
}

class _StoreItem {
  const _StoreItem(this.title, this.subtitle, this.price, this.icon);

  final String title;
  final String subtitle;
  final String price;
  final IconData icon;
}
