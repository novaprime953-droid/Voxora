import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../theme/voxora_theme.dart';

class AsyncValueView<T> extends StatelessWidget {
  const AsyncValueView({
    required this.value,
    required this.data,
    super.key,
    this.empty,
  });

  final AsyncValue<T> value;
  final Widget Function(T value) data;
  final Widget? empty;

  @override
  Widget build(BuildContext context) {
    return value.when(
      loading: () => const Center(
        child: CircularProgressIndicator(color: VoxoraColors.electricCyan),
      ),
      error: (error, stackTrace) => Center(
        child: Padding(
          padding: const EdgeInsets.all(VoxoraSpacing.xl),
          child: Text(
            error.toString(),
            textAlign: TextAlign.center,
            style: VoxoraTypography.bodyMedium.copyWith(
              color: VoxoraColors.rose,
            ),
          ),
        ),
      ),
      data: data,
    );
  }
}

class VoxoraEmptyState extends StatelessWidget {
  const VoxoraEmptyState({
    required this.icon,
    required this.title,
    required this.message,
    super.key,
  });

  final IconData icon;
  final String title;
  final String message;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(VoxoraSpacing.xl),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 42, color: VoxoraColors.electricCyan),
            const SizedBox(height: VoxoraSpacing.lg),
            Text(title, style: VoxoraTypography.h3, textAlign: TextAlign.center),
            const SizedBox(height: VoxoraSpacing.sm),
            Text(
              message,
              style: VoxoraTypography.bodyMedium,
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
