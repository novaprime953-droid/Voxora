import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../data/repositories/agora_room_repository.dart';
import '../../data/repositories/agora_voice_repository.dart';
import '../../domain/entities/voice_room.dart';
import '../controllers/active_room_controller.dart';

class VoiceRoomScreen extends ConsumerStatefulWidget {
  const VoiceRoomScreen({super.key});

  @override
  ConsumerState<VoiceRoomScreen> createState() => _VoiceRoomScreenState();
}

class _VoiceRoomScreenState extends ConsumerState<VoiceRoomScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabController;
  final _chatController = TextEditingController();
  final List<_RoomMessage> _messages = [
    const _RoomMessage('Host', 'Welcome to the room — luxury voices only.'),
    const _RoomMessage('System', 'Use the gifts panel to surprise the host.'),
  ];
  final List<String> _giftHistory = <String>[];
  String _selectedGift = 'Diamond';

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _chatController.dispose();
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final state = ref.watch(activeRoomControllerProvider);
    final room = state.voiceRoom;
    final livekitRoom = state.livekitRoom;
    final remoteParticipants =
        livekitRoom?.remoteParticipants.values.toList() ?? [];

    if (room == null) {
      return const Scaffold(
        body: VoxoraShell(
          child: Center(child: Text('No active room session.')),
        ),
      );
    }

    return Scaffold(
      body: VoxoraShell(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(24),
                border: Border.all(
                  color: VoxoraColors.gold.withValues(alpha: 0.35),
                ),
                boxShadow: [
                  BoxShadow(
                    color: VoxoraColors.gold.withValues(alpha: 0.16),
                    blurRadius: 28,
                    spreadRadius: 1,
                  ),
                ],
              ),
              child: ClipRRect(
                borderRadius: BorderRadius.circular(24),
                child: Image.asset(
                  'assets/luxury_frame.png',
                  height: 180,
                  fit: BoxFit.cover,
                  width: double.infinity,
                ),
              ),
            ),
            const SizedBox(height: VoxoraSpacing.md),
            _RoomHeader(
              room: room,
              onInvite: () => _showInviteSheet(context),
              onMore: () => _showRoomActions(context, room),
            ),
            const SizedBox(height: VoxoraSpacing.md),
            _RoomInfoCard(
              room: room,
              participantCount: remoteParticipants.length + 1,
              onFeatureTap: (feature) => _showFeatureSnack(context, feature),
            ),
            const SizedBox(height: VoxoraSpacing.md),
            Expanded(
              child: Column(
                children: [
                  Container(
                    decoration: BoxDecoration(
                      color: VoxoraColors.glass,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: VoxoraColors.glassStroke),
                    ),
                    child: TabBar(
                      controller: _tabController,
                      labelColor: VoxoraColors.electricCyan,
                      unselectedLabelColor: VoxoraColors.textSecondary,
                      indicatorColor: VoxoraColors.gold,
                      tabs: const [
                        Tab(text: 'Seats'),
                        Tab(text: 'Chat'),
                        Tab(text: 'Gifts'),
                      ],
                    ),
                  ),
                  const SizedBox(height: VoxoraSpacing.md),
                  Expanded(
                    child: TabBarView(
                      controller: _tabController,
                      children: [
                        _SeatGrid(
                          room: room,
                          localMuted: state.isMuted,
                          localName:
                              livekitRoom?.localParticipant?.identity ?? 'You',
                          remoteParticipants: remoteParticipants,
                          onSeatTap: (name) => _showMiniProfile(context, name),
                        ),
                        _ChatPanel(
                          messages: _messages,
                          controller: _chatController,
                          onSend: () => _sendChatMessage(),
                        ),
                        _GiftPanel(
                          selectedGift: _selectedGift,
                          giftHistory: _giftHistory,
                          onGiftSelected: (gift) =>
                              setState(() => _selectedGift = gift),
                          onSend: () => _sendGift(),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: VoxoraSpacing.md),
            VoxoraGlassContainer(
              padding: const EdgeInsets.all(VoxoraSpacing.md),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: [
                  _ControlButton(
                    icon: state.isMuted ? Icons.mic_off : Icons.mic,
                    active: !state.isMuted,
                    onPressed: state.isJoining
                        ? null
                        : () async {
                            await _joinVoiceSession();
                            await ref
                                .read(activeRoomControllerProvider.notifier)
                                .toggleMute();
                          },
                  ),
                  _ControlButton(
                    icon: state.hasHandRaised
                        ? Icons.front_hand
                        : Icons.front_hand_outlined,
                    active: state.hasHandRaised,
                    onPressed: state.isJoining
                        ? null
                        : () => ref
                              .read(activeRoomControllerProvider.notifier)
                              .toggleHand(),
                  ),
                  _ControlButton(
                    icon: Icons.message_outlined,
                    active: false,
                    onPressed: () => _tabController.animateTo(1),
                  ),
                  _ControlButton(
                    icon: Icons.card_giftcard_outlined,
                    active: false,
                    onPressed: () => _tabController.animateTo(2),
                  ),
                  _ControlButton(
                    icon: Icons.call_end,
                    active: true,
                    onPressed: () async {
                      await ref
                          .read(activeRoomControllerProvider.notifier)
                          .leave();
                      if (context.mounted) {
                        Navigator.of(context).pop();
                      }
                    },
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _sendChatMessage() async {
    final text = _chatController.text.trim();
    if (text.isEmpty) {
      return;
    }
    final room = ref.read(activeRoomControllerProvider).voiceRoom;
    if (room != null) {
      try {
        final repo = AgoraRoomRepository(
          baseUrl: 'https://voxora-api.example.com',
        );
        await repo.requestSeat(room.id, 'user_local', 'seat_1');
      } catch (_) {}
    }
    setState(() {
      _messages.add(_RoomMessage('You', text));
      _chatController.clear();
    });
  }

  Future<void> _joinVoiceSession() async {
    final room = ref.read(activeRoomControllerProvider).voiceRoom;
    if (room == null) {
      return;
    }

    try {
      final voiceRepo = AgoraVoiceRepository(
        baseUrl: 'https://voxora-api.example.com',
      );
      final tokenPayload = await voiceRepo.requestToken(room.id, 'local_user');
      if (!mounted) {
        return;
      }
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            'Agora token acquired: ${tokenPayload['token']?.toString().substring(0, 12) ?? 'ready'}',
          ),
        ),
      );
    } catch (error) {
      if (!mounted) {
        return;
      }
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text('Voice join failed: $error')));
    }
  }

  void _sendGift() {
    setState(() {
      _giftHistory.add(_selectedGift);
    });
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text('Sent $_selectedGift to the room')));
  }

  void _showMiniProfile(BuildContext context, String name) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (sheetContext) => VoxoraGlassContainer(
        padding: const EdgeInsets.all(VoxoraSpacing.lg),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  radius: 24,
                  backgroundColor: VoxoraColors.electricCyan,
                  child: Text(
                    name.isEmpty ? 'V' : name.substring(0, 1).toUpperCase(),
                  ),
                ),
                const SizedBox(width: VoxoraSpacing.md),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(name, style: VoxoraTypography.h3),
                      Text(
                        'VIP • Level 28 • Family',
                        style: VoxoraTypography.caption,
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: VoxoraSpacing.md),
            Wrap(
              spacing: VoxoraSpacing.sm,
              runSpacing: VoxoraSpacing.sm,
              children: const [
                _Badge(label: 'Follow'),
                _Badge(label: 'Gift', color: VoxoraColors.royalPurple),
                _Badge(label: 'Message', color: VoxoraColors.electricCyan),
                _Badge(label: 'Invite', color: VoxoraColors.gold),
              ],
            ),
            const SizedBox(height: VoxoraSpacing.md),
            Row(
              children: [
                Expanded(
                  child: VoxoraButton(
                    text: 'Gift',
                    icon: Icons.card_giftcard_outlined,
                    style: VoxoraButtonStyle.glass,
                    onPressed: () {
                      Navigator.of(sheetContext).pop();
                      _sendGift();
                    },
                  ),
                ),
                const SizedBox(width: VoxoraSpacing.md),
                Expanded(
                  child: VoxoraButton(
                    text: 'Invite',
                    icon: Icons.person_add_alt_1_outlined,
                    style: VoxoraButtonStyle.secondary,
                    onPressed: () => Navigator.of(sheetContext).pop(),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  void _showRoomActions(BuildContext context, VoiceRoom room) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (sheetContext) => VoxoraGlassContainer(
        padding: const EdgeInsets.all(VoxoraSpacing.lg),
        child: ListView(
          shrinkWrap: true,
          children: [
            Text('Room Controls', style: VoxoraTypography.h3),
            const SizedBox(height: VoxoraSpacing.md),
            ListTile(
              leading: const Icon(Icons.info_outline),
              title: const Text('Room Details'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.group_outlined),
              title: const Text('Members'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.admin_panel_settings_outlined),
              title: const Text('Admins'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.block_outlined),
              title: const Text('Blacklist'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.person_add_alt_1_outlined),
              title: const Text('Invite'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.share_outlined),
              title: const Text('Share'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.rule_outlined),
              title: const Text('Room Rules'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.report_outlined),
              title: const Text('Report Room'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.favorite_outline),
              title: const Text('Follow Room'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.volume_mute_outlined),
              title: const Text('Mute User'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.logout_outlined),
              title: const Text('Exit Room'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
          ],
        ),
      ),
    );
  }

  void _showInviteSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (sheetContext) => VoxoraGlassContainer(
        padding: const EdgeInsets.all(VoxoraSpacing.lg),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Invite Friends', style: VoxoraTypography.h3),
            const SizedBox(height: VoxoraSpacing.md),
            ListTile(
              leading: const Icon(Icons.people_outline),
              title: const Text('Friends'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.groups_outlined),
              title: const Text('Family'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
            ListTile(
              leading: const Icon(Icons.share_outlined),
              title: const Text('Share Link'),
              onTap: () => Navigator.of(sheetContext).pop(),
            ),
          ],
        ),
      ),
    );
  }

  void _showFeatureSnack(BuildContext context, String feature) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$feature is ready for your premium room experience'),
      ),
    );
  }
}

class _RoomHeader extends StatelessWidget {
  const _RoomHeader({
    required this.room,
    required this.onInvite,
    required this.onMore,
  });

  final VoiceRoom room;
  final VoidCallback onInvite;
  final VoidCallback onMore;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      isGlowing: true,
      child: Row(
        children: [
          IconButton(
            tooltip: 'Back',
            icon: const Icon(Icons.arrow_back_ios_new_rounded),
            onPressed: () => Navigator.of(context).pop(),
          ),
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: const LinearGradient(
                colors: [VoxoraColors.gold, VoxoraColors.electricCyan],
              ),
            ),
            child: const Icon(Icons.mic_rounded, color: Colors.black),
          ),
          const SizedBox(width: VoxoraSpacing.md),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(room.title, style: VoxoraTypography.h3),
                Text(
                  '${room.id} • ${room.type.name.toUpperCase()}',
                  style: VoxoraTypography.caption,
                ),
              ],
            ),
          ),
          IconButton(
            tooltip: 'Invite',
            icon: const Icon(Icons.person_add_alt_1_outlined),
            onPressed: onInvite,
          ),
          IconButton(
            tooltip: 'More',
            icon: const Icon(Icons.more_horiz),
            onPressed: onMore,
          ),
        ],
      ),
    );
  }
}

class _RoomInfoCard extends StatelessWidget {
  const _RoomInfoCard({
    required this.room,
    required this.participantCount,
    required this.onFeatureTap,
  });

  final VoiceRoom room;
  final int participantCount;
  final ValueChanged<String> onFeatureTap;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text('Luxury Room', style: VoxoraTypography.h3),
              const Spacer(),
              _Badge(label: 'Official'),
              const SizedBox(width: VoxoraSpacing.sm),
              _Badge(label: 'Family', color: VoxoraColors.royalPurple),
            ],
          ),
          const SizedBox(height: VoxoraSpacing.sm),
          Text(
            '$participantCount online • ${room.listenerCount} listening • ${room.topic}',
            style: VoxoraTypography.bodyMedium,
          ),
          const SizedBox(height: VoxoraSpacing.sm),
          Wrap(
            spacing: VoxoraSpacing.sm,
            runSpacing: VoxoraSpacing.sm,
            children: [
              _FeatureChip(
                label: 'PK Battle',
                onTap: () => onFeatureTap('PK Battle'),
              ),
              _FeatureChip(label: 'Games', onTap: () => onFeatureTap('Games')),
              _FeatureChip(label: 'Music', onTap: () => onFeatureTap('Music')),
              _FeatureChip(
                label: 'Follow',
                onTap: () => onFeatureTap('Follow'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SeatGrid extends StatelessWidget {
  const _SeatGrid({
    required this.room,
    required this.localMuted,
    required this.localName,
    required this.remoteParticipants,
    required this.onSeatTap,
  });

  final VoiceRoom room;
  final bool localMuted;
  final String localName;
  final List<dynamic> remoteParticipants;
  final ValueChanged<String> onSeatTap;

  @override
  Widget build(BuildContext context) {
    final seats = <Widget>[
      _SeatTile(
        name: localName,
        muted: localMuted,
        local: true,
        onTap: () => onSeatTap(localName),
      ),
      for (final participant in remoteParticipants.take(8))
        _SeatTile(
          name: participant.identity,
          muted: !participant.isMicrophoneEnabled(),
          onTap: () => onSeatTap(participant.identity),
        ),
    ];

    return GridView.builder(
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: VoxoraSpacing.md,
        mainAxisSpacing: VoxoraSpacing.md,
      ),
      itemCount: seats.length,
      itemBuilder: (context, index) => seats[index],
    );
  }
}

class _SeatTile extends StatelessWidget {
  const _SeatTile({
    required this.name,
    required this.muted,
    required this.onTap,
    this.local = false,
  });

  final String name;
  final bool muted;
  final VoidCallback onTap;
  final bool local;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: VoxoraGlassContainer(
        padding: const EdgeInsets.all(VoxoraSpacing.sm),
        isGlowing: !muted,
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            CircleAvatar(
              radius: 24,
              backgroundColor: local
                  ? VoxoraColors.electricCyan
                  : VoxoraColors.royalPurple,
              foregroundColor: Colors.black,
              child: Text(
                name.isEmpty ? 'V' : name.substring(0, 1).toUpperCase(),
              ),
            ),
            const SizedBox(height: VoxoraSpacing.sm),
            Text(
              local ? '$name (You)' : name,
              style: VoxoraTypography.caption,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: VoxoraSpacing.xs),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  muted ? Icons.mic_off : Icons.mic,
                  size: 14,
                  color: muted
                      ? VoxoraColors.textMuted
                      : VoxoraColors.electricCyan,
                ),
                const SizedBox(width: VoxoraSpacing.sm),
                _Badge(label: local ? 'Host' : 'VIP', color: VoxoraColors.gold),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _ChatPanel extends StatelessWidget {
  const _ChatPanel({
    required this.messages,
    required this.controller,
    required this.onSend,
  });

  final List<_RoomMessage> messages;
  final TextEditingController controller;
  final VoidCallback onSend;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Column(
        children: [
          Expanded(
            child: ListView.separated(
              itemCount: messages.length,
              separatorBuilder: (_, __) =>
                  const SizedBox(height: VoxoraSpacing.sm),
              itemBuilder: (context, index) {
                final message = messages[index];
                return Container(
                  padding: const EdgeInsets.all(VoxoraSpacing.sm),
                  decoration: BoxDecoration(
                    color: VoxoraColors.glass,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: VoxoraColors.glassStroke),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        message.user,
                        style: VoxoraTypography.caption.copyWith(
                          color: VoxoraColors.gold,
                        ),
                      ),
                      const SizedBox(height: VoxoraSpacing.xs),
                      Text(message.text, style: VoxoraTypography.bodyMedium),
                    ],
                  ),
                );
              },
            ),
          ),
          const SizedBox(height: VoxoraSpacing.md),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: controller,
                  decoration: const InputDecoration(
                    hintText: 'Say something premium…',
                  ),
                ),
              ),
              const SizedBox(width: VoxoraSpacing.sm),
              IconButton(
                icon: const Icon(
                  Icons.send_rounded,
                  color: VoxoraColors.electricCyan,
                ),
                onPressed: onSend,
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _GiftPanel extends StatelessWidget {
  const _GiftPanel({
    required this.selectedGift,
    required this.giftHistory,
    required this.onGiftSelected,
    required this.onSend,
  });

  final String selectedGift;
  final List<String> giftHistory;
  final ValueChanged<String> onGiftSelected;
  final VoidCallback onSend;

  @override
  Widget build(BuildContext context) {
    final gifts = ['Diamond', 'Luxury Car', 'Rose Pack', 'Lucky Star'];
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: VoxoraSpacing.sm,
            runSpacing: VoxoraSpacing.sm,
            children: gifts
                .map(
                  (gift) => ChoiceChip(
                    label: Text(gift),
                    selected: gift == selectedGift,
                    onSelected: (_) => onGiftSelected(gift),
                  ),
                )
                .toList(),
          ),
          const SizedBox(height: VoxoraSpacing.md),
          VoxoraButton(
            text: 'Send $selectedGift',
            icon: Icons.card_giftcard_outlined,
            style: VoxoraButtonStyle.secondary,
            onPressed: onSend,
          ),
          const SizedBox(height: VoxoraSpacing.md),
          if (giftHistory.isNotEmpty) ...[
            Text('Recent gifts', style: VoxoraTypography.caption),
            const SizedBox(height: VoxoraSpacing.sm),
            Wrap(
              spacing: VoxoraSpacing.sm,
              runSpacing: VoxoraSpacing.sm,
              children: giftHistory
                  .map((gift) => Chip(label: Text(gift)))
                  .toList(),
            ),
          ],
        ],
      ),
    );
  }
}

class _ControlButton extends StatelessWidget {
  const _ControlButton({
    required this.icon,
    required this.active,
    this.onPressed,
  });

  final IconData icon;
  final bool active;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    return IconButton(
      tooltip: icon.toString(),
      icon: Icon(icon),
      color: active ? VoxoraColors.electricCyan : VoxoraColors.textPrimary,
      onPressed: onPressed,
    );
  }
}

class _FeatureChip extends StatelessWidget {
  const _FeatureChip({required this.label, required this.onTap});

  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(
          horizontal: VoxoraSpacing.sm,
          vertical: VoxoraSpacing.xs,
        ),
        decoration: BoxDecoration(
          color: VoxoraColors.glass,
          borderRadius: BorderRadius.circular(999),
          border: Border.all(color: VoxoraColors.glassStroke),
        ),
        child: Text(label, style: VoxoraTypography.caption),
      ),
    );
  }
}

class _Badge extends StatelessWidget {
  const _Badge({required this.label, this.color = VoxoraColors.gold});

  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: VoxoraSpacing.sm,
        vertical: VoxoraSpacing.xs,
      ),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.16),
        border: Border.all(color: color.withValues(alpha: 0.45)),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        label,
        style: VoxoraTypography.caption.copyWith(color: color),
      ),
    );
  }
}

class _RoomMessage {
  const _RoomMessage(this.user, this.text);

  final String user;
  final String text;
}
