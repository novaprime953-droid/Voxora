import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../../core/widgets/async_value_view.dart';
import '../controllers/profile_controller.dart';

class SearchScreen extends ConsumerStatefulWidget {
  const SearchScreen({super.key});

  @override
  ConsumerState<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends ConsumerState<SearchScreen> {
  final _controller = TextEditingController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final results = ref.watch(profileSearchResultProvider);
    final followState = ref.watch(followControllerProvider);

    return Scaffold(
      body: VoxoraShell(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Discover', style: VoxoraTypography.h1),
            const SizedBox(height: VoxoraSpacing.lg),
            TextField(
              controller: _controller,
              decoration: const InputDecoration(
                prefixIcon: Icon(Icons.search),
                hintText: 'Search hosts, friends, and VIP creators',
              ),
              onChanged: (value) {
                ref.read(profileSearchQueryProvider.notifier).state =
                    value.trim();
              },
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            Expanded(
              child: AsyncValueView(
                value: results,
                data: (users) {
                  if (users.isEmpty) {
                    return const VoxoraEmptyState(
                      icon: Icons.manage_search,
                      title: 'Search Voxora',
                      message: 'Find people by display name and follow voices you like.',
                    );
                  }
                  return ListView.separated(
                    itemCount: users.length,
                    separatorBuilder: (_, __) =>
                        const SizedBox(height: VoxoraSpacing.sm),
                    itemBuilder: (context, index) {
                      final user = users[index];
                      final following = followState[user.uid] ?? false;
                      if (!followState.containsKey(user.uid)) {
                        Future.microtask(() {
                          ref
                              .read(followControllerProvider.notifier)
                              .checkFollowStatus(user.uid);
                        });
                      }
                      return VoxoraGlassContainer(
                        padding: const EdgeInsets.all(VoxoraSpacing.md),
                        child: Row(
                          children: [
                            CircleAvatar(child: Text(user.initials)),
                            const SizedBox(width: VoxoraSpacing.md),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(user.displayName, style: VoxoraTypography.h3),
                                  Text('@${user.handle}', style: VoxoraTypography.caption),
                                ],
                              ),
                            ),
                            TextButton(
                              onPressed: () async {
                                await ref
                                    .read(followControllerProvider.notifier)
                                    .toggleFollow(user.uid);
                              },
                              child: Text(following ? 'Following' : 'Follow'),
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
