import 'package:flutter/material.dart';
import '../../core/constants/voxora_assets.dart';

class RoleBadgeWidget extends StatelessWidget {
  const RoleBadgeWidget({
    required this.role,
    super.key,
    this.size = 24.0,
  });

  final String role;
  final double size;

  @override
  Widget build(BuildContext context) {
    final path = VoxoraAssets.roleBadges[role.toLowerCase()];
    if (path == null) return const SizedBox.shrink();
    return Image.asset(path, width: size, height: size, fit: BoxFit.contain);
  }
}

class BadgeRow extends StatelessWidget {
  const BadgeRow({
    required this.role,
    required this.vipLevel,
    required this.svipLevel,
    super.key,
  });

  final String role;
  final int vipLevel;
  final int svipLevel;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (svipLevel > 0) ...[
          Image.asset(
            VoxoraAssets.svipBadgeBg(svipLevel),
            height: 20,
            fit: BoxFit.contain,
          ),
          const SizedBox(width: 4),
        ] else if (vipLevel > 0) ...[
          Image.asset(
            VoxoraAssets.vipIconBg(vipLevel.clamp(1, 7)),
            height: 20,
            fit: BoxFit.contain,
          ),
          const SizedBox(width: 4),
        ],
        RoleBadgeWidget(role: role, size: 20),
      ],
    );
  }
}
