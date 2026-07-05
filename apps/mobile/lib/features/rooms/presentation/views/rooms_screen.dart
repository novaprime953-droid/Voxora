import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../../core/widgets/async_value_view.dart';
import '../../domain/entities/voice_room.dart';
import '../controllers/active_room_controller.dart';
import 'voice_room_screen.dart';

class RoomsScreen extends ConsumerStatefulWidget {
  const RoomsScreen({super.key});

  @override
  ConsumerState<RoomsScreen> createState() => _RoomsScreenState();
}

class _RoomsScreenState extends ConsumerState<RoomsScreen> {
  final _titleController = TextEditingController();
  VoiceRoomType _type = VoiceRoomType.public;

  @override
  void dispose() {
    _titleController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final rooms = ref.watch(activeRoomsListProvider);
    return Scaffold(
      body: VoxoraShell(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Voice Rooms', style: VoxoraTypography.h1),
            const SizedBox(height: VoxoraSpacing.lg),
            VoxoraGlassContainer(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text('Create a room', style: VoxoraTypography.h3),
                  const SizedBox(height: VoxoraSpacing.md),
                  TextField(
                    controller: _titleController,
                    decoration: const InputDecoration(
                      hintText: 'Room title',
                      prefixIcon: Icon(Icons.mic_none),
                    ),
                  ),
                  const SizedBox(height: VoxoraSpacing.md),
                  SegmentedButton<VoiceRoomType>(
                    segments: const [
                      ButtonSegment(
                        value: VoiceRoomType.public,
                        label: Text('Public'),
                      ),
                      ButtonSegment(
                        value: VoiceRoomType.private,
                        label: Text('Private'),
                      ),
                      ButtonSegment(
                        value: VoiceRoomType.stage,
                        label: Text('Stage'),
                      ),
                    ],
                    selected: {_type},
                    onSelectionChanged: (value) {
                      setState(() => _type = value.first);
                    },
                  ),
                  const SizedBox(height: VoxoraSpacing.md),
                  VoxoraButton(
                    text: 'Start Room',
                    icon: Icons.add_circle_outline,
                    onPressed: _createRoom,
                  ),
                ],
              ),
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            Expanded(
              child: AsyncValueView(
                value: rooms,
                data: (items) {
                  if (items.isEmpty) {
                    return const VoxoraEmptyState(
                      icon: Icons.voice_chat_outlined,
                      title: 'No active rooms',
                      message: 'Create a public, private, or stage room.',
                    );
                  }
                  return ListView.separated(
                    itemCount: items.length,
                    separatorBuilder: (_, __) =>
                        const SizedBox(height: VoxoraSpacing.sm),
                    itemBuilder: (context, index) => _RoomTile(room: items[index]),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _createRoom() async {
    final title = _titleController.text.trim();
    if (title.isEmpty) {
      return;
    }
    final room = await ref.read(activeRoomControllerProvider.notifier).createRoom(
          title: title,
          type: _type,
        );
    _titleController.clear();
    if (!mounted) {
      return;
    }
    await ref.read(activeRoomControllerProvider.notifier).joinVoiceRoom(room);
    if (!mounted) {
      return;
    }
    await Navigator.of(context).push(
      MaterialPageRoute<void>(builder: (_) => const VoiceRoomScreen()),
    );
  }
}

class _RoomTile extends ConsumerWidget {
  const _RoomTile({required this.room});

  final VoiceRoom room;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Row(
        children: [
          const Icon(Icons.graphic_eq, color: VoxoraColors.electricCyan),
          const SizedBox(width: VoxoraSpacing.md),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(room.title, style: VoxoraTypography.h3),
                Text(
                  '${room.type.name} • ${room.listenerCount} listeners',
                  style: VoxoraTypography.caption,
                ),
              ],
            ),
          ),
          TextButton(
            onPressed: () {
              ref.read(activeRoomControllerProvider.notifier).joinVoiceRoom(room);
              Navigator.of(context).push(
                MaterialPageRoute<void>(builder: (_) => const VoiceRoomScreen()),
              );
            },
            child: const Text('Join'),
          ),
        ],
      ),
    );
  }
}
