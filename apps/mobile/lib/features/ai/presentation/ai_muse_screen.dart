import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/theme/voxora_theme.dart';
import 'ai_controller.dart';

class AiMuseScreen extends ConsumerStatefulWidget {
  const AiMuseScreen({super.key});

  @override
  ConsumerState<AiMuseScreen> createState() => _AiMuseScreenState();
}

class _AiMuseScreenState extends ConsumerState<AiMuseScreen> {
  final _vibeController = TextEditingController(
    text: 'late night creators, music, luxury networking',
  );

  @override
  void dispose() {
    _vibeController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final state = ref.watch(aiMuseControllerProvider);
    return Scaffold(
      appBar: AppBar(title: const Text('Voxora Muse')),
      body: VoxoraShell(
        child: ListView(
          children: [
            VoxoraGlassContainer(
              isGlowing: true,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('AI room magic', style: VoxoraTypography.h1),
                  const SizedBox(height: VoxoraSpacing.sm),
                  Text(
                    'Generate irresistible room ideas, hooks, and event concepts with Gemini.',
                    style: VoxoraTypography.bodyMedium,
                  ),
                ],
              ),
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            TextField(
              controller: _vibeController,
              minLines: 2,
              maxLines: 4,
              decoration: const InputDecoration(
                labelText: 'Room vibe',
                prefixIcon: Icon(Icons.auto_awesome),
              ),
            ),
            const SizedBox(height: VoxoraSpacing.md),
            VoxoraButton(
              text: 'Generate Ideas',
              icon: Icons.bolt,
              isLoading: state.isLoading,
              onPressed: () {
                ref
                    .read(aiMuseControllerProvider.notifier)
                    .generateIdeas(_vibeController.text.trim());
              },
            ),
            const SizedBox(height: VoxoraSpacing.xl),
            state.when(
              loading: () => const Center(
                child: CircularProgressIndicator(
                  color: VoxoraColors.electricCyan,
                ),
              ),
              error: (error, _) => VoxoraGlassContainer(
                child: Text(
                  error.toString(),
                  style: VoxoraTypography.bodyMedium.copyWith(
                    color: VoxoraColors.rose,
                  ),
                ),
              ),
              data: (text) => text == null || text.isEmpty
                  ? VoxoraGlassContainer(
                      child: Text(
                        'Gemini API key Functions side configure karne ke baad ideas yahan appear honge.',
                        style: VoxoraTypography.bodyMedium,
                      ),
                    )
                  : VoxoraGlassContainer(
                      child: Text(text, style: VoxoraTypography.bodyMedium),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
