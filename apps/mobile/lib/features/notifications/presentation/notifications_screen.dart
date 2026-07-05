import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/theme/voxora_theme.dart';
import '../../../core/widgets/async_value_view.dart';
import 'notifications_controller.dart';

class NotificationsScreen extends ConsumerWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final notifications = ref.watch(notificationsProvider);

    return Scaffold(
      appBar: AppBar(title: const Text('Notifications')),
      body: VoxoraShell(
        child: AsyncValueView(
          value: notifications,
          data: (items) {
            if (items.isEmpty) {
              return const VoxoraEmptyState(
                icon: Icons.notifications_none,
                title: 'No notifications',
                message: 'Room invites, follows, event reminders, and rewards will appear here.',
              );
            }
            return ListView.separated(
              itemCount: items.length,
              separatorBuilder: (_, __) => const SizedBox(height: VoxoraSpacing.sm),
              itemBuilder: (context, index) {
                final item = items[index];
                return VoxoraGlassContainer(
                  padding: const EdgeInsets.all(VoxoraSpacing.md),
                  isGlowing: !item.read,
                  child: Row(
                    children: [
                      Icon(
                        _iconForType(item.type.name),
                        color: VoxoraColors.electricCyan,
                      ),
                      const SizedBox(width: VoxoraSpacing.md),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(item.title, style: VoxoraTypography.h3),
                            Text(item.body, style: VoxoraTypography.bodyMedium),
                          ],
                        ),
                      ),
                      if (!item.read)
                        IconButton(
                          tooltip: 'Mark read',
                          icon: const Icon(Icons.done),
                          onPressed: () => ref
                              .read(notificationsRepositoryProvider)
                              .markRead(item.id),
                        ),
                    ],
                  ),
                );
              },
            );
          },
        ),
      ),
    );
  }

  IconData _iconForType(String type) {
    return switch (type) {
      'follow' => Icons.person_add_alt_1,
      'room' => Icons.mic_none,
      'event' => Icons.event_available,
      'gift' => Icons.card_giftcard,
      _ => Icons.notifications_active_outlined,
    };
  }
}
