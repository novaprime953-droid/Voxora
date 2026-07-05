import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/providers/firebase_providers.dart';
import '../../../auth/domain/entities/user_profile.dart';
import '../../domain/repository/profile_repository.dart';
import '../../data/repositories/profile_repository_impl.dart';

final profileRepositoryProvider = Provider<ProfileRepository>((ref) {
  return ProfileRepositoryImpl(
    firebaseAuth: ref.watch(firebaseAuthProvider),
    firestore: ref.watch(firestoreProvider),
  );
});

final profileSearchQueryProvider = StateProvider<String>((ref) => '');

final profileSearchResultProvider = FutureProvider<List<UserProfile>>((ref) async {
  final query = ref.watch(profileSearchQueryProvider);
  final repo = ref.watch(profileRepositoryProvider);
  return await repo.searchUsers(query);
});

class FollowController extends StateNotifier<Map<String, bool>> {
  FollowController(this._repository) : super({});

  final ProfileRepository _repository;

  Future<void> checkFollowStatus(String targetUid) async {
    final following = await _repository.isFollowing(targetUid);
    state = {...state, targetUid: following};
  }

  Future<void> toggleFollow(String targetUid) async {
    final isCurrentlyFollowing = state[targetUid] ?? false;
    
    // Optimistic UI state update
    state = {...state, targetUid: !isCurrentlyFollowing};

    try {
      if (isCurrentlyFollowing) {
        await _repository.unfollowUser(targetUid);
      } else {
        await _repository.followUser(targetUid);
      }
    } catch (e) {
      // Revert if database write errors out
      state = {...state, targetUid: isCurrentlyFollowing};
      rethrow;
    }
  }
}

final followControllerProvider = StateNotifierProvider<FollowController, Map<String, bool>>((ref) {
  return FollowController(ref.watch(profileRepositoryProvider));
});
