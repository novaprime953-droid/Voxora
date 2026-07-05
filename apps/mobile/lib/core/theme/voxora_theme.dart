import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class VoxoraColors {
  const VoxoraColors._();

  static const obsidian = Color(0xFF0A0F1F);
  static const night = Color(0xFF0E0B1F);
  static const surface = Color(0xFF151129);
  static const royalPurple = Color(0xFF7C4DFF);
  static const deepPurple = Color(0xFF4A16B8);
  static const electricCyan = Color(0xFF00E5FF);
  static const neonBlue = Color(0xFF2F80FF);
  static const gold = Color(0xFFFFC857);
  static const rose = Color(0xFFFF4D8D);
  static const success = Color(0xFF34D399);
  static const glass = Color(0x1FFFFFFF);
  static const glassStrong = Color(0x33161129);
  static const glassStroke = Color(0x29FFFFFF);
  static const textPrimary = Color(0xFFF8F7FF);
  static const textSecondary = Color(0xFFBDB7DA);
  static const textMuted = Color(0xFF7E789A);
}

class VoxoraSpacing {
  const VoxoraSpacing._();

  static const xs = 4.0;
  static const sm = 8.0;
  static const md = 12.0;
  static const lg = 16.0;
  static const xl = 24.0;
  static const xxl = 32.0;
  static const xxxl = 48.0;

  static const s = sm;
  static const m = lg;
  static const l = xl;
}

class VoxoraTypography {
  const VoxoraTypography._();

  static TextStyle get display => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 36,
        fontWeight: FontWeight.w800,
        height: 1.1,
      );

  static TextStyle get h1 => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 28,
        fontWeight: FontWeight.w800,
        height: 1.2,
      );

  static TextStyle get h2 => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 22,
        fontWeight: FontWeight.w700,
        height: 1.25,
      );

  static TextStyle get h3 => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 18,
        fontWeight: FontWeight.w700,
        height: 1.3,
      );

  static TextStyle get bodyLarge => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 16,
        fontWeight: FontWeight.w500,
        height: 1.45,
      );

  static TextStyle get bodyMedium => GoogleFonts.sora(
        color: VoxoraColors.textSecondary,
        fontSize: 14,
        fontWeight: FontWeight.w400,
        height: 1.5,
      );

  static TextStyle get label => GoogleFonts.sora(
        color: VoxoraColors.textPrimary,
        fontSize: 13,
        fontWeight: FontWeight.w700,
        height: 1.3,
      );

  static TextStyle get caption => GoogleFonts.sora(
        color: VoxoraColors.textMuted,
        fontSize: 12,
        fontWeight: FontWeight.w600,
        height: 1.3,
      );

  static TextStyle get display1 => display;
}

ThemeData getVoxoraTheme() {
  final base = ThemeData.dark(useMaterial3: true);
  return base.copyWith(
    scaffoldBackgroundColor: VoxoraColors.obsidian,
    colorScheme: const ColorScheme.dark(
      primary: VoxoraColors.royalPurple,
      secondary: VoxoraColors.electricCyan,
      surface: VoxoraColors.surface,
      error: VoxoraColors.rose,
    ),
    textTheme: TextTheme(
      displayLarge: VoxoraTypography.display,
      headlineLarge: VoxoraTypography.h1,
      headlineMedium: VoxoraTypography.h2,
      titleMedium: VoxoraTypography.h3,
      bodyLarge: VoxoraTypography.bodyLarge,
      bodyMedium: VoxoraTypography.bodyMedium,
      labelLarge: VoxoraTypography.label,
      labelSmall: VoxoraTypography.caption,
    ),
    appBarTheme: AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      centerTitle: false,
      titleTextStyle: VoxoraTypography.h3,
      iconTheme: const IconThemeData(color: VoxoraColors.textPrimary),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: VoxoraColors.glass,
      labelStyle: VoxoraTypography.bodyMedium,
      hintStyle: VoxoraTypography.bodyMedium.copyWith(
        color: VoxoraColors.textMuted,
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(16),
        borderSide: const BorderSide(color: VoxoraColors.glassStroke),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(16),
        borderSide: const BorderSide(color: VoxoraColors.electricCyan),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(16),
        borderSide: const BorderSide(color: VoxoraColors.rose),
      ),
      focusedErrorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(16),
        borderSide: const BorderSide(color: VoxoraColors.rose),
      ),
    ),
    snackBarTheme: SnackBarThemeData(
      backgroundColor: VoxoraColors.surface,
      contentTextStyle: VoxoraTypography.bodyMedium,
      behavior: SnackBarBehavior.floating,
    ),
  );
}

class VoxoraShell extends StatelessWidget {
  const VoxoraShell({
    required this.child,
    super.key,
    this.padding = const EdgeInsets.all(VoxoraSpacing.lg),
  });

  final Widget child;
  final EdgeInsetsGeometry padding;

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            VoxoraColors.obsidian,
            VoxoraColors.night,
            Color(0xFF090818),
          ],
        ),
      ),
      child: Stack(
        children: [
          const _AmbientGlow(
            alignment: Alignment(-1.2, -1.0),
            color: VoxoraColors.royalPurple,
            size: 320,
            opacity: 0.24,
          ),
          const _AmbientGlow(
            alignment: Alignment(1.1, 0.85),
            color: VoxoraColors.electricCyan,
            size: 280,
            opacity: 0.13,
          ),
          SafeArea(
            child: Padding(
              padding: padding,
              child: child,
            ),
          ),
        ],
      ),
    );
  }
}

class _AmbientGlow extends StatelessWidget {
  const _AmbientGlow({
    required this.alignment,
    required this.color,
    required this.size,
    required this.opacity,
  });

  final Alignment alignment;
  final Color color;
  final double size;
  final double opacity;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: alignment,
      child: IgnorePointer(
        child: ImageFiltered(
          imageFilter: ImageFilter.blur(sigmaX: 60, sigmaY: 60),
          child: Container(
            width: size,
            height: size,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: color.withValues(alpha: opacity),
            ),
          ),
        ),
      ),
    );
  }
}

class VoxoraGlassContainer extends StatelessWidget {
  const VoxoraGlassContainer({
    required this.child,
    super.key,
    this.padding = const EdgeInsets.all(VoxoraSpacing.lg),
    this.borderRadius = 20,
    this.isGlowing = false,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final bool isGlowing;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 22, sigmaY: 22),
        child: DecoratedBox(
          decoration: BoxDecoration(
            color: VoxoraColors.glass,
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(
              color: isGlowing
                  ? VoxoraColors.electricCyan.withValues(alpha: 0.42)
                  : VoxoraColors.glassStroke,
            ),
            boxShadow: [
              BoxShadow(
                color: (isGlowing
                        ? VoxoraColors.electricCyan
                        : VoxoraColors.royalPurple)
                    .withValues(alpha: isGlowing ? 0.18 : 0.08),
                blurRadius: 28,
                spreadRadius: -8,
                offset: const Offset(0, 16),
              ),
            ],
          ),
          child: Padding(
            padding: padding,
            child: child,
          ),
        ),
      ),
    );
  }
}

enum VoxoraButtonStyle { primary, secondary, glass, danger }

class VoxoraButton extends StatefulWidget {
  const VoxoraButton({
    required this.text,
    required this.onPressed,
    super.key,
    this.style = VoxoraButtonStyle.primary,
    this.icon,
    this.isLoading = false,
  });

  final String text;
  final VoidCallback? onPressed;
  final VoxoraButtonStyle style;
  final IconData? icon;
  final bool isLoading;

  @override
  State<VoxoraButton> createState() => _VoxoraButtonState();
}

class _VoxoraButtonState extends State<VoxoraButton> {
  bool _pressed = false;

  @override
  Widget build(BuildContext context) {
    final enabled = widget.onPressed != null && !widget.isLoading;
    final colors = switch (widget.style) {
      VoxoraButtonStyle.primary => const [
          VoxoraColors.royalPurple,
          VoxoraColors.electricCyan,
        ],
      VoxoraButtonStyle.secondary => const [
          VoxoraColors.deepPurple,
          VoxoraColors.royalPurple,
        ],
      VoxoraButtonStyle.danger => const [
          VoxoraColors.rose,
          Color(0xFFFF6B4A),
        ],
      VoxoraButtonStyle.glass => const [
          VoxoraColors.glass,
          VoxoraColors.glassStrong,
        ],
    };
    final foreground = widget.style == VoxoraButtonStyle.primary
        ? Colors.black
        : VoxoraColors.textPrimary;

    return GestureDetector(
      onTapDown: enabled ? (_) => setState(() => _pressed = true) : null,
      onTapUp: enabled ? (_) => setState(() => _pressed = false) : null,
      onTapCancel: enabled ? () => setState(() => _pressed = false) : null,
      child: AnimatedScale(
        duration: const Duration(milliseconds: 120),
        curve: Curves.easeOutCubic,
        scale: _pressed ? 0.98 : 1,
        child: DecoratedBox(
          decoration: BoxDecoration(
            gradient: LinearGradient(colors: colors),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: VoxoraColors.glassStroke),
            boxShadow: [
              BoxShadow(
                color: colors.last.withValues(alpha: enabled ? 0.28 : 0.06),
                blurRadius: 18,
                spreadRadius: -5,
                offset: const Offset(0, 10),
              ),
            ],
          ),
          child: Material(
            color: Colors.transparent,
            child: InkWell(
              borderRadius: BorderRadius.circular(16),
              onTap: enabled ? widget.onPressed : null,
              child: Padding(
                padding: const EdgeInsets.symmetric(
                  horizontal: VoxoraSpacing.xl,
                  vertical: VoxoraSpacing.lg,
                ),
                child: Center(
                  child: widget.isLoading
                      ? SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(
                            strokeWidth: 2,
                            color: foreground,
                          ),
                        )
                      : Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            if (widget.icon != null) ...[
                              Icon(widget.icon, color: foreground, size: 18),
                              const SizedBox(width: VoxoraSpacing.sm),
                            ],
                            Flexible(
                              child: Text(
                                widget.text,
                                overflow: TextOverflow.ellipsis,
                                style: VoxoraTypography.label.copyWith(
                                  color: foreground,
                                ),
                              ),
                            ),
                          ],
                        ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class VoxoraSpeakerWave extends StatefulWidget {
  const VoxoraSpeakerWave({super.key, this.isAnimating = true});

  final bool isAnimating;

  @override
  State<VoxoraSpeakerWave> createState() => _VoxoraSpeakerWaveState();
}

class _VoxoraSpeakerWaveState extends State<VoxoraSpeakerWave>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  final _heights = const [9.0, 18.0, 28.0, 15.0, 22.0];

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    );
    if (widget.isAnimating) {
      _controller.repeat(reverse: true);
    }
  }

  @override
  void didUpdateWidget(covariant VoxoraSpeakerWave oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.isAnimating && !_controller.isAnimating) {
      _controller.repeat(reverse: true);
    }
    if (!widget.isAnimating && _controller.isAnimating) {
      _controller.stop();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, child) {
        return Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            for (var i = 0; i < _heights.length; i++)
              Container(
                width: 4,
                height: 5 + (_heights[i] * (0.35 + _controller.value * 0.65)),
                margin: const EdgeInsets.symmetric(horizontal: 2),
                decoration: BoxDecoration(
                  color: VoxoraColors.electricCyan,
                  borderRadius: BorderRadius.circular(999),
                ),
              ),
          ],
        );
      },
    );
  }
}
