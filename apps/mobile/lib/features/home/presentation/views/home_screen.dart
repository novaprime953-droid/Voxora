import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../../core/widgets/async_value_view.dart';
import '../../../ai/presentation/ai_muse_screen.dart';
import '../../../auth/presentation/controllers/auth_controller.dart';
import '../../../notifications/presentation/notifications_screen.dart';
import '../../../profile/presentation/views/store_screen.dart';
import '../../../rooms/presentation/controllers/active_room_controller.dart';
import '../../../rooms/presentation/views/voice_room_screen.dart';
import '../../../vip/presentation/vip_center_screen.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).value;
    final rooms = ref.watch(activeRoomsListProvider);

    return Scaffold(
      body: VoxoraShell(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Voxora', style: VoxoraTypography.display),
                      Text(
                        'Welcome back, ${profile?.displayName ?? 'creator'}',
                        style: VoxoraTypography.bodyMedium,
                      ),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: 'Notifications',
                  icon: const Icon(Icons.notifications_outlined),
                  onPressed: () => Navigator.of(context).push(
                    MaterialPageRoute<void>(
                      builder: (_) => const NotificationsScreen(),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            VoxoraGlassContainer(
              isGlowing: true,
              child: Row(
                children: [
                  Container(
                    width: 56,
                    height: 56,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: const LinearGradient(
                        colors: [VoxoraColors.gold, VoxoraColors.electricCyan],
                      ),
                    ),
                    child: const Icon(Icons.mic_rounded, color: Colors.black),
                  ),
                  const SizedBox(width: VoxoraSpacing.lg),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Tonight on Voxora', style: VoxoraTypography.h3),
                        Text(
                          'Luxury live rooms, curated hosts, and premium social energy.',
                          style: VoxoraTypography.bodyMedium,
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            Wrap(
              spacing: VoxoraSpacing.sm,
              runSpacing: VoxoraSpacing.sm,
              children: [
                _Pill(label: 'Mine', icon: Icons.favorite_outline),
                _Pill(label: 'Party', icon: Icons.celebration_outlined),
                _Pill(label: 'Following', icon: Icons.people_outline),
                _Pill(label: 'Live', icon: Icons.videocam_outlined),
              ],
            ),
            const SizedBox(height: VoxoraSpacing.lg),
            Row(
              children: [
                Expanded(
                  child: VoxoraButton(
                    text: 'AI Muse',
                    icon: Icons.auto_awesome,
                    style: VoxoraButtonStyle.secondary,
                    onPressed: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => const AiMuseScreen(),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: VoxoraSpacing.md),
                Expanded(
                  child: VoxoraButton(
                    text: 'VIP',
                    icon: Icons.workspace_premium_outlined,
                    style: VoxoraButtonStyle.glass,
                    onPressed: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => const VipCenterScreen(),
                      ),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: VoxoraSpacing.md),
            VoxoraButton(
              text: 'Open Store',
              icon: Icons.storefront_outlined,
              style: VoxoraButtonStyle.glass,
              onPressed: () => Navigator.of(context).push(
                MaterialPageRoute<void>(builder: (_) => const StoreScreen()),
              ),
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            Text(
              'LIVE NOW',
              style: VoxoraTypography.caption.copyWith(
                color: VoxoraColors.electricCyan,
              ),
            ),
            const SizedBox(height: VoxoraSpacing.sm),
            Expanded(
              child: AsyncValueView(
                value: rooms,
                data: (items) {
                  if (items.isEmpty) {
                    return const VoxoraEmptyState(
                      icon: Icons.mic_none,
                      title: 'No rooms are live yet',
                      message:
                          'Create the first stage and bring the room to life.',
                    );
                  }
                  return ListView.separated(
                    itemCount: items.length,
                    separatorBuilder: (_, __) =>
                        const SizedBox(height: VoxoraSpacing.sm),
                    itemBuilder: (context, index) {
                      final room = items[index];
                      return VoxoraGlassContainer(
                        padding: const EdgeInsets.all(VoxoraSpacing.md),
                        child: Row(
                          children: [
                            Container(
                              width: 46,
                              height: 46,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                color: VoxoraColors.electricCyan.withValues(
                                  alpha: 0.16,
                                ),
                              ),
                              child: const Icon(
                                Icons.graphic_eq,
                                color: VoxoraColors.electricCyan,
                              ),
                            ),
                            const SizedBox(width: VoxoraSpacing.md),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(room.title, style: VoxoraTypography.h3),
                                  Text(
                                    '${room.type.name} • ${room.listenerCount} listening',
                                    style: VoxoraTypography.caption,
                                  ),
                                ],
                              ),
                            ),
                            VoxoraButton(
                              text: 'Join',
                              style: VoxoraButtonStyle.glass,
                              onPressed: () {
                                ref
                                    .read(activeRoomControllerProvider.notifier)
                                    .joinVoiceRoom(room);
                                Navigator.of(context).push(
                                  MaterialPageRoute<void>(
                                    builder: (_) => const VoiceRoomScreen(),
                                  ),
                                );
                              },
                            ),
                          ],
                        ),
                      );
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Pill extends StatelessWidget {
  const _Pill({required this.label, required this.icon});

  final String label;
  final IconData icon;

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
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: VoxoraColors.electricCyan),
          const SizedBox(width: VoxoraSpacing.sm),
          Text(label, style: VoxoraTypography.caption),
        ],
      ),
    );
  }
}
