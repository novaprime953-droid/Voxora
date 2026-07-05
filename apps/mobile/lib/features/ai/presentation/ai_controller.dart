import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/providers/service_providers.dart';
import '../data/ai_repository.dart';

final aiRepositoryProvider = Provider<AiRepository>((ref) {
  return AiRepository(apiClient: ref.watch(voxoraApiClientProvider));
});

class AiMuseController extends StateNotifier<AsyncValue<String?>> {
  AiMuseController(this._repository) : super(const AsyncValue.data(null));

  final AiRepository _repository;

  Future<void> generateIdeas(String vibe) async {
    state = const AsyncValue.loading();
    try {
      final ideas = await _repository.generateRoomIdeas(vibe);
      state = AsyncValue.data(ideas);
    } catch (error, stackTrace) {
      state = AsyncValue.error(error, stackTrace);
    }
  }
}

final aiMuseControllerProvider =
    StateNotifierProvider<AiMuseController, AsyncValue<String?>>((ref) {
      return AiMuseController(ref.watch(aiRepositoryProvider));
    });
