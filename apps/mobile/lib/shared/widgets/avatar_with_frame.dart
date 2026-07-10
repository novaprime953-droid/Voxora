import 'package:flutter/material.dart';
import '../../core/constants/voxora_assets.dart';
import '../../core/theme/voxora_theme.dart';

class AvatarWithFrame extends StatelessWidget {
  const AvatarWithFrame({
    super.key,
    this.imageUrl,
    this.initials = 'V',
    this.vipLevel = 0,
    this.svipLevel = 0,
    this.size = 56.0,
    this.isLocal = false,
    this.isSpeaking = false,
  });

  final String? imageUrl;
  final String initials;
  final int vipLevel;
  final int svipLevel;
  final double size;
  final bool isLocal;
  final bool isSpeaking;

  @override
  Widget build(BuildContext context) {
    final frameSize = size * 1.35;
    return SizedBox(
      width: frameSize,
      height: frameSize,
      child: Stack(
        alignment: Alignment.center,
        children: [
          // Speaking glow ring
          if (isSpeaking)
            AnimatedContainer(
              duration: const Duration(milliseconds: 300),
              width: size + 8,
              height: size + 8,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: VoxoraColors.electricCyan.withValues(alpha: 0.6),
                    blurRadius: 16,
                    spreadRadius: 4,
                  ),
                ],
              ),
            ),

          // Avatar circle
          Container(
            width: size,
            height: size,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: LinearGradient(
                colors: isLocal
                    ? [VoxoraColors.electricCyan, VoxoraColors.royalPurple]
                    : [VoxoraColors.royalPurple, VoxoraColors.deepPurple],
              ),
            ),
            child: imageUrl != null
                ? ClipOval(
                    child: Image.network(
                      imageUrl!,
                      fit: BoxFit.cover,
                      errorBuilder: (_, __, ___) => _initials(),
                    ),
                  )
                : _initials(),
          ),

          // VIP / SVIP frame overlay
          if (svipLevel > 0)
            Positioned.fill(
              child: Image.asset(
                VoxoraAssets.svipHead(svipLevel.clamp(1, 6)),
                fit: BoxFit.contain,
              ),
            )
          else if (vipLevel > 0)
            Positioned.fill(
              child: Image.asset(
                VoxoraAssets.vipIconBg(vipLevel.clamp(1, 7)),
                fit: BoxFit.contain,
              ),
            ),
        ],
      ),
    );
  }

  Widget _initials() => Center(
        child: Text(
          initials.isNotEmpty ? initials[0].toUpperCase() : 'V',
          style: TextStyle(
            color: Colors.white,
            fontSize: size * 0.38,
            fontWeight: FontWeight.bold,
          ),
        ),
      );
}
