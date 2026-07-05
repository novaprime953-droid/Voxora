import '../../../auth/domain/entities/user_profile.dart';

abstract class ProfileRepository {
  /// Toggle follow state for a user.
  Future<void> followUser(String targetUid);

  /// Remove follow relationship.
  Future<void> unfollowUser(String targetUid);

  /// Check if current user follows target user.
  Future<bool> isFollowing(String targetUid);

  /// Query profiles matching query term.
  Future<List<UserProfile>> searchUsers(String query);

  /// Request peer friendship connection.
  Future<void> sendFriendRequest(String targetUid);

  /// Cancel or decline friend request.
  Future<void> rejectFriendRequest(String requestId);

  /// Confirm incoming friendship request.
  Future<void> acceptFriendRequest(String requestId);

  /// Listen to user's achievements list.
  Future<List<Map<String, dynamic>>> fetchAchievements(String uid);
}
