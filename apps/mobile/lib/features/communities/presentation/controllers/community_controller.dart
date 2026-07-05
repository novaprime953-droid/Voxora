import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/providers/firebase_providers.dart';
import '../../data/repositories/community_repository_impl.dart';
import '../../domain/entities/community.dart';
import '../../domain/repository/community_repository.dart';

final communityRepositoryProvider = Provider<CommunityRepository>((ref) {
  return CommunityRepositoryImpl(
    firebaseAuth: ref.watch(firebaseAuthProvider),
    firestore: ref.watch(firestoreProvider),
  );
});

final communitiesListProvider = StreamProvider<List<Community>>((ref) {
  return ref.watch(communityRepositoryProvider).communities;
});

final activeCommunityIdProvider = StateProvider<String?>((ref) => null);

final communityAnnouncementsProvider =
    StreamProvider.family<List<Map<String, dynamic>>, String>((ref, id) {
  return ref.watch(communityRepositoryProvider).announcements(id);
});
