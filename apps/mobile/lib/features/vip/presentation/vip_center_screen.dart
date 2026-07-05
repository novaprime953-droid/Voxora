import 'package:flutter/material.dart';

import '../../../core/theme/voxora_theme.dart';
import '../domain/vip_models.dart';

class VipCenterScreen extends StatelessWidget {
  const VipCenterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('VIP Center')),
      body: VoxoraShell(
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              VoxoraGlassContainer(
                isGlowing: true,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Voxora VIP', style: VoxoraTypography.h1),
                    const SizedBox(height: VoxoraSpacing.sm),
                    Text(
                      'Luxury perks, animated frames, premium room privileges, and VIP renewal paths.',
                      style: VoxoraTypography.bodyMedium,
                    ),
                  ],
                ),
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              for (final tier in voxoraVipTiers)
                Padding(
                  padding: const EdgeInsets.only(bottom: VoxoraSpacing.md),
                  child: VoxoraGlassContainer(
                    isGlowing: tier.level == 2,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Icon(
                              Icons.workspace_premium,
                              color: tier.level == 3
                                  ? VoxoraColors.gold
                                  : VoxoraColors.electricCyan,
                            ),
                            const SizedBox(width: VoxoraSpacing.md),
                            Expanded(
                              child: Text(
                                tier.name,
                                style: VoxoraTypography.h2,
                              ),
                            ),
                            Text(tier.price, style: VoxoraTypography.label),
                          ],
                        ),
                        const SizedBox(height: VoxoraSpacing.md),
                        for (final benefit in tier.benefits)
                          Padding(
                            padding: const EdgeInsets.only(
                              bottom: VoxoraSpacing.xs,
                            ),
                            child: Row(
                              children: [
                                const Icon(
                                  Icons.check_circle,
                                  size: 16,
                                  color: VoxoraColors.success,
                                ),
                                const SizedBox(width: VoxoraSpacing.sm),
                                Expanded(
                                  child: Text(
                                    benefit,
                                    style: VoxoraTypography.bodyMedium,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        const SizedBox(height: VoxoraSpacing.md),
                        VoxoraButton(
                          text: 'Upgrade',
                          style: VoxoraButtonStyle.secondary,
                          onPressed: () {},
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
