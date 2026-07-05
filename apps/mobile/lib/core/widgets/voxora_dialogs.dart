import 'package:flutter/material.dart';

import '../theme/voxora_theme.dart';

Future<bool> showVoxoraConfirmDialog({
  required BuildContext context,
  required String title,
  required String message,
  String confirmText = 'Confirm',
}) async {
  final result = await showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      backgroundColor: VoxoraColors.surface,
      title: Text(title, style: VoxoraTypography.h3),
      content: Text(message, style: VoxoraTypography.bodyMedium),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(false),
          child: const Text('Cancel'),
        ),
        TextButton(
          onPressed: () => Navigator.of(context).pop(true),
          child: Text(confirmText),
        ),
      ],
    ),
  );
  return result ?? false;
}

Future<T?> showVoxoraBottomSheet<T>({
  required BuildContext context,
  required Widget child,
}) {
  return showModalBottomSheet<T>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (context) => VoxoraGlassContainer(
      borderRadius: 28,
      child: SafeArea(child: child),
    ),
  );
}
