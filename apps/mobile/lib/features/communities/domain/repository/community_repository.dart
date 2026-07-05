import '../entities/community.dart';

abstract class CommunityRepository {
  /// Stream listing all active communities.
  Stream<List<Community>> get communities;

  /// Register a new community document.
  Future<Community> createCommunity({
    required String name,
    required String description,
  });

  /// Join community member list and increment memberCount.
  Future<void> joinCommunity(String communityId);

  /// Remove user membership.
  Future<void> leaveCommunity(String communityId);

  /// Post a new announcement to community sub-collection.
  Future<void> postAnnouncement(String communityId, String title, String body);

  /// Fetch announcements stream.
  Stream<List<Map<String, dynamic>>> announcements(String communityId);
}
