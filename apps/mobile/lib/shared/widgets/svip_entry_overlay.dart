import 'package:flutter/material.dart';
import '../../core/constants/voxora_assets.dart';
import '../../core/theme/voxora_theme.dart';
import 'svga_widget.dart';
import 'avatar_with_frame.dart';

class SvipEntryOverlay extends StatefulWidget {
  const SvipEntryOverlay({
    required this.svipLevel,
    required this.userName,
    required this.onDone,
    super.key,
    this.userImageUrl,
  });

  final int svipLevel;
  final String userName;
  final String? userImageUrl;
  final VoidCallback onDone;

  @override
  State<SvipEntryOverlay> createState() => _SvipEntryOverlayState();
}

class _SvipEntryOverlayState extends State<SvipEntryOverlay>
    with SingleTickerProviderStateMixin {
  late final AnimationController _fadeCtrl;
  late final Animation<double> _fade;

  @override
  void initState() {
    super.initState();
    _fadeCtrl = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 400),
    );
    _fade = CurvedAnimation(parent: _fadeCtrl, curve: Curves.easeIn);
    _fadeCtrl.forward();
    // Auto dismiss after 3.5s
    Future.delayed(const Duration(milliseconds: 3500), () {
      if (mounted) {
        _fadeCtrl.reverse().then((_) => widget.onDone());
      }
    });
  }

  @override
  void dispose() {
    _fadeCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final level = widget.svipLevel.clamp(1, 6);
    return FadeTransition(
      opacity: _fade,
      child: Stack(
        children: [
          // Full screen SVGA animation
          SvgaOverlay(
            assetPath: VoxoraAssets.svipEnterAnim(level),
            onDone: widget.onDone,
          ),

          // User info card at bottom
          Positioned(
            bottom: 80,
            left: 0,
            right: 0,
            child: Center(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(99),
                  gradient: LinearGradient(
                    colors: [
                      _svipColor(level).withValues(alpha: 0.3),
                      Colors.black.withValues(alpha: 0.6),
                    ],
                  ),
                  border: Border.all(color: _svipColor(level).withValues(alpha: 0.5)),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    AvatarWithFrame(
                      imageUrl: widget.userImageUrl,
                      initials: widget.userName,
                      svipLevel: level,
                      size: 40,
                    ),
                    const SizedBox(width: 12),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(widget.userName,
                            style: VoxoraTypography.label.copyWith(
                                color: _svipColor(level))),
                        Text('SVIP $level entered the room',
                            style: VoxoraTypography.caption),
                      ],
                    ),
                    const SizedBox(width: 12),
                    Image.asset(
                      VoxoraAssets.svipBadgeBg(level),
                      height: 28,
                      errorBuilder: (_, __, ___) => const SizedBox.shrink(),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Color _svipColor(int level) {
    const colors = [
      Color(0xFFFFD700), // 1 gold
      Color(0xFF00E5FF), // 2 cyan
      Color(0xFFFF5EC4), // 3 rose
      Color(0xFF7C4DFF), // 4 purple
      Color(0xFFFF6B4A), // 5 orange
      Color(0xFFFFFFFF), // 6 white diamond
    ];
    return colors[(level - 1).clamp(0, 5)];
  }
}
