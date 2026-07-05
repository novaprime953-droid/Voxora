import 'package:flutter/material.dart';

import '../../../../core/theme/voxora_theme.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: VoxoraShell(
        child: Center(
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  width: 112,
                  height: 112,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: const LinearGradient(
                      colors: [VoxoraColors.gold, VoxoraColors.electricCyan],
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: VoxoraColors.gold.withValues(alpha: 0.35),
                        blurRadius: 28,
                        spreadRadius: -8,
                      ),
                    ],
                  ),
                  child: const Icon(
                    Icons.mic_rounded,
                    size: 52,
                    color: Colors.black,
                  ),
                ),
                const SizedBox(height: VoxoraSpacing.xl),
                Text('VOXORA', style: VoxoraTypography.display),
                const SizedBox(height: VoxoraSpacing.sm),
                Text(
                  'premium voice rooms, curated hosts, and luxury social energy.',
                  textAlign: TextAlign.center,
                  style: VoxoraTypography.bodyLarge,
                ),
                const SizedBox(height: VoxoraSpacing.xl),
                VoxoraGlassContainer(
                  isGlowing: true,
                  child: Column(
                    children: [
                      Row(
                        children: const [
                          Icon(
                            Icons.wifi_tethering_rounded,
                            color: VoxoraColors.gold,
                          ),
                          SizedBox(width: VoxoraSpacing.sm),
                          Expanded(child: Text('Network ready')),
                        ],
                      ),
                      const SizedBox(height: VoxoraSpacing.md),
                      Row(
                        children: const [
                          Icon(
                            Icons.shield_outlined,
                            color: VoxoraColors.electricCyan,
                          ),
                          SizedBox(width: VoxoraSpacing.sm),
                          Expanded(
                            child: Text('Secure sessions and private rooms'),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
