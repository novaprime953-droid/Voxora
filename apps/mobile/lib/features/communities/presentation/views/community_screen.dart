import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../../core/widgets/async_value_view.dart';
import '../../domain/entities/community.dart';
import '../controllers/community_controller.dart';

class CommunityScreen extends ConsumerStatefulWidget {
  const CommunityScreen({super.key});

  @override
  ConsumerState<CommunityScreen> createState() => _CommunityScreenState();
}

class _CommunityScreenState extends ConsumerState<CommunityScreen> {
  final _nameController = TextEditingController();
  final _descriptionController = TextEditingController();
  final _announcementController = TextEditingController();

  @override
  void dispose() {
    _nameController.dispose();
    _descriptionController.dispose();
    _announcementController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final communities = ref.watch(communitiesListProvider);
    final activeId = ref.watch(activeCommunityIdProvider);

    return Scaffold(
      body: VoxoraShell(
        child: AsyncValueView(
          value: communities,
          data: (items) {
            final active = activeId == null
                ? null
                : items.cast<Community?>().firstWhere(
                      (community) => community?.id == activeId,
                      orElse: () => null,
                    );
            if (active != null) {
              return _CommunityDetail(
                community: active,
                announcementController: _announcementController,
              );
            }
            return Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text('Communities', style: VoxoraTypography.h1),
                const SizedBox(height: VoxoraSpacing.lg),
                VoxoraGlassContainer(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Text('Create a community', style: VoxoraTypography.h3),
                      const SizedBox(height: VoxoraSpacing.md),
                      TextField(
                        controller: _nameController,
                        decoration: const InputDecoration(
                          labelText: 'Name',
                          prefixIcon: Icon(Icons.groups_outlined),
                        ),
                      ),
                      const SizedBox(height: VoxoraSpacing.md),
                      TextField(
                        controller: _descriptionController,
                        decoration: const InputDecoration(
                          labelText: 'Description',
                        ),
                      ),
                      const SizedBox(height: VoxoraSpacing.md),
                      VoxoraButton(
                        text: 'Create Community',
                        icon: Icons.add,
                        onPressed: _createCommunity,
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: VoxoraSpacing.xl),
                Expanded(
                  child: items.isEmpty
                      ? const VoxoraEmptyState(
                          icon: Icons.groups_outlined,
                          title: 'No communities yet',
                          message: 'Launch a guild for events, rooms, and announcements.',
                        )
                      : ListView.separated(
                          itemCount: items.length,
                          separatorBuilder: (_, __) =>
                              const SizedBox(height: VoxoraSpacing.sm),
                          itemBuilder: (context, index) {
                            final community = items[index];
                            return VoxoraGlassContainer(
                              padding: const EdgeInsets.all(VoxoraSpacing.md),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Expanded(
                                        child: Text(
                                          community.name,
                                          style: VoxoraTypography.h3,
                                        ),
                                      ),
                                      Text(
                                        '${community.memberCount} members',
                                        style: VoxoraTypography.caption,
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: VoxoraSpacing.sm),
                                  Text(
                                    community.description,
                                    style: VoxoraTypography.bodyMedium,
                                  ),
                                  const SizedBox(height: VoxoraSpacing.md),
                                  Row(
                                    children: [
                                      Expanded(
                                        child: VoxoraButton(
                                          text: community.myRole ==
                                                  CommunityRole.guest
                                              ? 'Join'
                                              : 'Open',
                                          style: VoxoraButtonStyle.glass,
                                          onPressed: () async {
                                            if (community.myRole ==
                                                CommunityRole.guest) {
                                              await ref
                                                  .read(
                                                    communityRepositoryProvider,
                                                  )
                                                  .joinCommunity(community.id);
                                            }
                                            ref
                                                .read(
                                                  activeCommunityIdProvider
                                                      .notifier,
                                                )
                                                .state = community.id;
                                          },
                                        ),
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            );
                          },
                        ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }

  Future<void> _createCommunity() async {
    final name = _nameController.text.trim();
    if (name.isEmpty) {
      return;
    }
    final community = await ref.read(communityRepositoryProvider).createCommunity(
          name: name,
          description: _descriptionController.text.trim(),
        );
    _nameController.clear();
    _descriptionController.clear();
    ref.read(activeCommunityIdProvider.notifier).state = community.id;
  }
}

class _CommunityDetail extends ConsumerWidget {
  const _CommunityDetail({
    required this.community,
    required this.announcementController,
  });

  final Community community;
  final TextEditingController announcementController;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final announcements = ref.watch(communityAnnouncementsProvider(community.id));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          children: [
            IconButton(
              icon: const Icon(Icons.arrow_back),
              onPressed: () {
                ref.read(activeCommunityIdProvider.notifier).state = null;
              },
            ),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(community.name, style: VoxoraTypography.h2),
                  Text(
                    'Role: ${community.myRole.name}',
                    style: VoxoraTypography.caption,
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: VoxoraSpacing.lg),
        if (community.canModerate) ...[
          VoxoraGlassContainer(
            padding: const EdgeInsets.all(VoxoraSpacing.md),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: announcementController,
                    decoration: const InputDecoration(
                      hintText: 'Post an announcement',
                    ),
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.send, color: VoxoraColors.electricCyan),
                  onPressed: () async {
                    final body = announcementController.text.trim();
                    if (body.isEmpty) {
                      return;
                    }
                    await ref
                        .read(communityRepositoryProvider)
                        .postAnnouncement(community.id, 'Announcement', body);
                    announcementController.clear();
                  },
                ),
              ],
            ),
          ),
          const SizedBox(height: VoxoraSpacing.lg),
        ],
        Expanded(
          child: AsyncValueView(
            value: announcements,
            data: (items) {
              if (items.isEmpty) {
                return const VoxoraEmptyState(
                  icon: Icons.campaign_outlined,
                  title: 'No announcements',
                  message: 'Community updates will appear here.',
                );
              }
              return ListView.separated(
                itemCount: items.length,
                separatorBuilder: (_, __) =>
                    const SizedBox(height: VoxoraSpacing.sm),
                itemBuilder: (context, index) {
                  final item = items[index];
                  return VoxoraGlassContainer(
                    padding: const EdgeInsets.all(VoxoraSpacing.md),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          item['title'] as String? ?? 'Announcement',
                          style: VoxoraTypography.h3,
                        ),
                        const SizedBox(height: VoxoraSpacing.sm),
                        Text(
                          item['body'] as String? ?? '',
                          style: VoxoraTypography.bodyMedium,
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
    );
  }
}
