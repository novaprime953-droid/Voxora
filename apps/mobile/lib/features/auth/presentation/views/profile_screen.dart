import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/voxora_theme.dart';
import '../../../profile/presentation/views/settings_screen.dart';
import '../../../profile/presentation/views/store_screen.dart';
import '../../../vip/presentation/vip_center_screen.dart';
import '../controllers/auth_controller.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).value;
    final displayName = profile?.displayName ?? 'Voxora Creator';
    final handle = profile?.handle ?? 'voxora';
    final badges = profile?.badges.isNotEmpty == true
        ? profile!.badges
        : const ['Verified', 'Host'];
    final vipLevel = profile?.vipLevel ?? 0;
    final level = profile?.level ?? 1;
    final xp = profile?.xp ?? 0;
    final coins = profile?.coinBalance ?? 0;
    final role = _roleLabel(badges);

    return Scaffold(
      body: VoxoraShell(
        child: profile == null
            ? const Center(child: CircularProgressIndicator())
            : SingleChildScrollView(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Text(
                          'ME',
                          style: VoxoraTypography.caption.copyWith(
                            color: VoxoraColors.gold,
                          ),
                        ),
                        const Spacer(),
                        IconButton(
                          tooltip: 'Settings',
                          icon: const Icon(Icons.settings_outlined),
                          onPressed: () => Navigator.of(context).push(
                            MaterialPageRoute<void>(
                              builder: (_) => const SettingsScreen(),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: VoxoraSpacing.lg),
                    VoxoraGlassContainer(
                      isGlowing: vipLevel > 0,
                      padding: const EdgeInsets.all(VoxoraSpacing.xl),
                      child: Column(
                        children: [
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Stack(
                                children: [
                                  Container(
                                    width: 112,
                                    height: 112,
                                    decoration: BoxDecoration(
                                      shape: BoxShape.circle,
                                      border: Border.all(
                                        color: vipLevel > 0
                                            ? VoxoraColors.gold
                                            : VoxoraColors.electricCyan,
                                        width: 3,
                                      ),
                                      boxShadow: [
                                        BoxShadow(
                                          color: VoxoraColors.royalPurple
                                              .withValues(alpha: 0.22),
                                          blurRadius: 30,
                                          offset: const Offset(0, 18),
                                        ),
                                      ],
                                    ),
                                    child: Padding(
                                      padding: const EdgeInsets.all(8),
                                      child: Container(
                                        decoration: BoxDecoration(
                                          shape: BoxShape.circle,
                                          gradient: LinearGradient(
                                            colors: vipLevel > 0
                                                ? const [
                                                    VoxoraColors.gold,
                                                    VoxoraColors.electricCyan,
                                                  ]
                                                : const [
                                                    VoxoraColors.royalPurple,
                                                    VoxoraColors.deepPurple,
                                                  ],
                                          ),
                                        ),
                                        alignment: Alignment.center,
                                        child: Text(
                                          profile.initials,
                                          style: VoxoraTypography.display
                                              .copyWith(color: Colors.black),
                                        ),
                                      ),
                                    ),
                                  ),
                                  Positioned(
                                    right: 0,
                                    bottom: 0,
                                    child: Container(
                                      padding: const EdgeInsets.all(6),
                                      decoration: const BoxDecoration(
                                        shape: BoxShape.circle,
                                        color: VoxoraColors.surface,
                                      ),
                                      child: Icon(
                                        vipLevel > 0
                                            ? Icons.workspace_premium
                                            : Icons.verified,
                                        color: vipLevel > 0
                                            ? VoxoraColors.gold
                                            : VoxoraColors.electricCyan,
                                        size: 18,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(width: VoxoraSpacing.lg),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      children: [
                                        Expanded(
                                          child: Text(
                                            displayName,
                                            style: VoxoraTypography.h1,
                                          ),
                                        ),
                                        _TinyPill(
                                          label: role,
                                          color: VoxoraColors.gold,
                                        ),
                                      ],
                                    ),
                                    const SizedBox(height: VoxoraSpacing.xs),
                                    Text(
                                      '@$handle',
                                      style: VoxoraTypography.bodyLarge,
                                    ),
                                    const SizedBox(height: VoxoraSpacing.sm),
                                    Text(
                                      profile.bio.isEmpty
                                          ? 'Curating velvet rooms, glowing communities, and premium energy.'
                                          : profile.bio,
                                      style: VoxoraTypography.bodyMedium,
                                    ),
                                    const SizedBox(height: VoxoraSpacing.md),
                                    Wrap(
                                      spacing: VoxoraSpacing.sm,
                                      runSpacing: VoxoraSpacing.sm,
                                      children: [
                                        _TinyPill(
                                          label: 'VIP $vipLevel',
                                          color: VoxoraColors.gold,
                                        ),
                                        _TinyPill(
                                          label: 'Lv $level',
                                          color: VoxoraColors.electricCyan,
                                        ),
                                        _TinyPill(
                                          label: 'XP $xp',
                                          color: VoxoraColors.royalPurple,
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: VoxoraSpacing.xl),
                          Row(
                            children: [
                              Expanded(
                                child: _ActionButton(
                                  icon: Icons.copy_outlined,
                                  label: 'Copy ID',
                                  onPressed: () => _copyId(context, handle),
                                ),
                              ),
                              const SizedBox(width: VoxoraSpacing.sm),
                              Expanded(
                                child: _ActionButton(
                                  icon: Icons.qr_code_2_outlined,
                                  label: 'QR',
                                  onPressed: () => _showSnack(
                                    context,
                                    'QR code ready for sharing',
                                  ),
                                ),
                              ),
                              const SizedBox(width: VoxoraSpacing.sm),
                              Expanded(
                                child: _ActionButton(
                                  icon: Icons.share_outlined,
                                  label: 'Share',
                                  onPressed: () => _showSnack(
                                    context,
                                    'Profile link prepared',
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    Row(
                      children: [
                        Expanded(
                          child: _StatCard(label: 'Followers', value: '12.8K'),
                        ),
                        const SizedBox(width: VoxoraSpacing.md),
                        Expanded(
                          child: _StatCard(label: 'Following', value: '1.2K'),
                        ),
                      ],
                    ),
                    const SizedBox(height: VoxoraSpacing.md),
                    Row(
                      children: [
                        Expanded(
                          child: _StatCard(label: 'Visitors', value: '4.6K'),
                        ),
                        const SizedBox(width: VoxoraSpacing.md),
                        Expanded(
                          child: _StatCard(label: 'Popularity', value: '91%'),
                        ),
                      ],
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    _SectionTitle(title: 'Profile intelligence'),
                    const SizedBox(height: VoxoraSpacing.md),
                    VoxoraGlassContainer(
                      padding: const EdgeInsets.all(VoxoraSpacing.lg),
                      child: Wrap(
                        spacing: VoxoraSpacing.sm,
                        runSpacing: VoxoraSpacing.sm,
                        children: [
                          _InfoChip(label: 'Gender • Female'),
                          _InfoChip(label: 'Country • UAE'),
                          _InfoChip(label: 'Birthday • Mar 14'),
                          _InfoChip(label: 'Constellation • Pisces'),
                          _InfoChip(label: 'Family • Velvet Circle'),
                          _InfoChip(label: 'CP Partner • Available'),
                          _InfoChip(label: 'Registered • 2024'),
                          _InfoChip(label: 'Last Active • 2m ago'),
                        ],
                      ),
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    _SectionTitle(title: 'Profile actions'),
                    const SizedBox(height: VoxoraSpacing.md),
                    Wrap(
                      spacing: VoxoraSpacing.sm,
                      runSpacing: VoxoraSpacing.sm,
                      children: [
                        _ActionChip(
                          label: 'Edit Profile',
                          icon: Icons.edit_outlined,
                          onTap: () =>
                              _showSnack(context, 'Edit profile flow ready'),
                        ),
                        _ActionChip(
                          label: 'Change Avatar',
                          icon: Icons.photo_camera_outlined,
                          onTap: () =>
                              _showSnack(context, 'Avatar upload flow ready'),
                        ),
                        _ActionChip(
                          label: 'Upload Cover',
                          icon: Icons.image_outlined,
                          onTap: () =>
                              _showSnack(context, 'Cover upload flow ready'),
                        ),
                        _ActionChip(
                          label: 'Background',
                          icon: Icons.wallpaper_outlined,
                          onTap: () => _showSnack(
                            context,
                            'Animated background support ready',
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    _SectionTitle(title: 'Customization'),
                    const SizedBox(height: VoxoraSpacing.md),
                    VoxoraGlassContainer(
                      padding: const EdgeInsets.all(VoxoraSpacing.lg),
                      child: Wrap(
                        spacing: VoxoraSpacing.sm,
                        runSpacing: VoxoraSpacing.sm,
                        children: [
                          _InfoChip(label: 'Frame • Royal Halo'),
                          _InfoChip(label: 'Bubble • Velvet Glow'),
                          _InfoChip(label: 'Entrance • Aurora'),
                          _InfoChip(label: 'Vehicle • Sapphire Jet'),
                          _InfoChip(label: 'Theme • Moonlight'),
                          _InfoChip(label: 'Medal • Elite Host'),
                          _InfoChip(label: 'Title • Curator'),
                          _InfoChip(label: 'Ring • Dynamic Glow'),
                        ],
                      ),
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    _SectionTitle(title: 'Growth studio'),
                    const SizedBox(height: VoxoraSpacing.md),
                    GridView.count(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      crossAxisCount: 2,
                      mainAxisSpacing: VoxoraSpacing.md,
                      crossAxisSpacing: VoxoraSpacing.md,
                      childAspectRatio: 1.15,
                      children: [
                        _StudioCard(
                          title: 'Store',
                          subtitle: 'Frames, VIP, bubbles, themes',
                          icon: Icons.storefront_outlined,
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute<void>(
                              builder: (_) => const StoreScreen(),
                            ),
                          ),
                        ),
                        _StudioCard(
                          title: 'VIP',
                          subtitle: 'Tiered perks and renewal',
                          icon: Icons.workspace_premium_outlined,
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute<void>(
                              builder: (_) => const VipCenterScreen(),
                            ),
                          ),
                        ),
                        _StudioCard(
                          title: 'Wallet',
                          subtitle: '$coins coins ready',
                          icon: Icons.account_balance_wallet_outlined,
                          onTap: () =>
                              _showSnack(context, 'Wallet dashboard is ready'),
                        ),
                        _StudioCard(
                          title: 'Settings',
                          subtitle: 'Privacy, security, logout',
                          icon: Icons.tune_outlined,
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute<void>(
                              builder: (_) => const SettingsScreen(),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                    VoxoraButton(
                      text: 'Open premium studio',
                      icon: Icons.auto_awesome,
                      style: VoxoraButtonStyle.secondary,
                      onPressed: () =>
                          _showSnack(context, 'Premium studio expanded'),
                    ),
                    const SizedBox(height: VoxoraSpacing.xl),
                  ],
                ),
              ),
      ),
    );
  }

  void _copyId(BuildContext context, String handle) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text('Copied $handle to clipboard')));
  }

  void _showSnack(BuildContext context, String message) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }

  static String _roleLabel(List<String> badges) {
    final normalized = badges.map((badge) => badge.toLowerCase()).toSet();
    if (normalized.contains('super admin')) {
      return 'Super Admin';
    }
    if (normalized.contains('admin')) {
      return 'Admin';
    }
    if (normalized.contains('manager')) {
      return 'Manager';
    }
    if (normalized.contains('host')) {
      return 'Host';
    }
    if (normalized.contains('verified')) {
      return 'Verified';
    }
    return 'Creator';
  }
}

class _SectionTitle extends StatelessWidget {
  const _SectionTitle({required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Text(title, style: VoxoraTypography.h3);
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(value, style: VoxoraTypography.h2),
          const SizedBox(height: VoxoraSpacing.xs),
          Text(label, style: VoxoraTypography.caption),
        ],
      ),
    );
  }
}

class _TinyPill extends StatelessWidget {
  const _TinyPill({required this.label, required this.color});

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
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: color.withValues(alpha: 0.35)),
      ),
      child: Text(
        label,
        style: VoxoraTypography.caption.copyWith(color: color),
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  const _ActionButton({
    required this.icon,
    required this.label,
    required this.onPressed,
  });

  final IconData icon;
  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.symmetric(vertical: VoxoraSpacing.sm),
      child: InkWell(
        onTap: onPressed,
        child: Column(
          children: [
            Icon(icon, color: VoxoraColors.electricCyan),
            const SizedBox(height: VoxoraSpacing.xs),
            Text(label, style: VoxoraTypography.caption),
          ],
        ),
      ),
    );
  }
}

class _ActionChip extends StatelessWidget {
  const _ActionChip({
    required this.label,
    required this.icon,
    required this.onTap,
  });

  final String label;
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(999),
      child: Container(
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
            Icon(icon, size: 16, color: VoxoraColors.gold),
            const SizedBox(width: VoxoraSpacing.sm),
            Text(label, style: VoxoraTypography.caption),
          ],
        ),
      ),
    );
  }
}

class _InfoChip extends StatelessWidget {
  const _InfoChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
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
    );
  }
}

class _StudioCard extends StatelessWidget {
  const _StudioCard({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.onTap,
  });

  final String title;
  final String subtitle;
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return VoxoraGlassContainer(
      padding: const EdgeInsets.all(VoxoraSpacing.md),
      child: InkWell(
        onTap: onTap,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(icon, color: VoxoraColors.electricCyan, size: 24),
            const SizedBox(height: VoxoraSpacing.md),
            Text(title, style: VoxoraTypography.h3),
            const SizedBox(height: VoxoraSpacing.xs),
            Text(subtitle, style: VoxoraTypography.caption),
          ],
        ),
      ),
    );
  }
}
