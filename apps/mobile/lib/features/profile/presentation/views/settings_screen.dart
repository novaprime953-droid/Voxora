import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../auth/presentation/controllers/auth_controller.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      appBar: AppBar(title: const Text('Settings')),
      body: VoxoraShell(
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              VoxoraGlassContainer(
                isGlowing: true,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Control center', style: VoxoraTypography.h3),
                    const SizedBox(height: VoxoraSpacing.sm),
                    Text(
                      'Privacy, security, and notifications stay enterprise-grade and easy to manage.',
                      style: VoxoraTypography.bodyMedium,
                    ),
                  ],
                ),
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              _SettingsTile(
                icon: Icons.notifications_outlined,
                title: 'Push notifications',
                subtitle: 'Room invites, events, messages, rewards',
                trailing: Switch(value: true, onChanged: (_) {}),
              ),
              _SettingsTile(
                icon: Icons.privacy_tip_outlined,
                title: 'Privacy and safety',
                subtitle: 'Blocks, reports, profile visibility',
                trailing: const Icon(Icons.chevron_right),
              ),
              _SettingsTile(
                icon: Icons.security_outlined,
                title: 'Security',
                subtitle: 'Sessions, account controls, App Check',
                trailing: const Icon(Icons.chevron_right),
              ),
              _SettingsTile(
                icon: Icons.language_outlined,
                title: 'Language',
                subtitle: 'English, Arabic, Urdu, and more',
                trailing: const Icon(Icons.chevron_right),
              ),
              _SettingsTile(
                icon: Icons.storage_outlined,
                title: 'Storage',
                subtitle: 'Offline cache, avatar cache, premium assets',
                trailing: const Icon(Icons.chevron_right),
              ),
              const SizedBox(height: VoxoraSpacing.xl),
              VoxoraButton(
                text: 'Sign Out',
                icon: Icons.logout,
                style: VoxoraButtonStyle.danger,
                onPressed: () =>
                    ref.read(authControllerProvider.notifier).signOut(),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _SettingsTile extends StatelessWidget {
  const _SettingsTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.trailing,
  });

  final IconData icon;
  final String title;
  final String subtitle;
  final Widget trailing;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: VoxoraSpacing.sm),
      child: VoxoraGlassContainer(
        padding: const EdgeInsets.all(VoxoraSpacing.md),
        child: Row(
          children: [
            Icon(icon, color: VoxoraColors.electricCyan),
            const SizedBox(width: VoxoraSpacing.md),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: VoxoraTypography.h3),
                  Text(subtitle, style: VoxoraTypography.caption),
                ],
              ),
            ),
            trailing,
          ],
        ),
      ),
    );
  }
}
