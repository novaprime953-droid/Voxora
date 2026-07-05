import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../communities/presentation/views/community_screen.dart';
import '../../../profile/presentation/views/search_screen.dart';
import '../../../profile/presentation/views/settings_screen.dart';
import '../../../rooms/presentation/views/rooms_screen.dart';
import 'home_screen.dart';
import '../../../auth/presentation/views/profile_screen.dart';

final homeTabProvider = StateProvider<int>((ref) => 0);

class HomeShellScreen extends ConsumerWidget {
  const HomeShellScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final index = ref.watch(homeTabProvider);
    final screens = const [
      HomeScreen(),
      SearchScreen(),
      RoomsScreen(),
      CommunityScreen(),
      ProfileScreen(),
    ];

    return Scaffold(
      body: IndexedStack(index: index, children: screens),
      bottomNavigationBar: DecoratedBox(
        decoration: const BoxDecoration(
          color: VoxoraColors.night,
          border: Border(top: BorderSide(color: VoxoraColors.glassStroke)),
        ),
        child: NavigationBar(
          selectedIndex: index,
          backgroundColor: Colors.transparent,
          indicatorColor: VoxoraColors.royalPurple.withValues(alpha: 0.35),
          labelBehavior: NavigationDestinationLabelBehavior.alwaysShow,
          onDestinationSelected: (value) {
            if (value == 5) {
              Navigator.of(context).push(
                MaterialPageRoute<void>(
                  builder: (_) => const SettingsScreen(),
                ),
              );
              return;
            }
            ref.read(homeTabProvider.notifier).state = value;
          },
          destinations: const [
            NavigationDestination(icon: Icon(Icons.home_outlined), label: 'Home'),
            NavigationDestination(icon: Icon(Icons.explore_outlined), label: 'Discover'),
            NavigationDestination(icon: Icon(Icons.mic_none), label: 'Rooms'),
            NavigationDestination(icon: Icon(Icons.groups_outlined), label: 'Guilds'),
            NavigationDestination(icon: Icon(Icons.person_outline), label: 'Profile'),
          ],
        ),
      ),
    );
  }
}
