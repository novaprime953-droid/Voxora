import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/providers/firebase_providers.dart';
import '../data/gamification_repository.dart';
import '../domain/gamification_models.dart';

final gamificationRepositoryProvider = Provider<GamificationRepository>((ref) {
  return GamificationRepository(
    auth: ref.watch(firebaseAuthProvider),
    firestore: ref.watch(firestoreProvider),
  );
});

final userProgressProvider = StreamProvider<UserProgress>((ref) {
  return ref.watch(gamificationRepositoryProvider).watchProgress();
});

final achievementsProvider = StreamProvider<List<Achievement>>((ref) {
  return ref.watch(gamificationRepositoryProvider).watchAchievements();
});
