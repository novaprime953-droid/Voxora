import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import '../../../auth/domain/entities/user_profile.dart';
import '../../domain/repository/profile_repository.dart';

class ProfileRepositoryImpl implements ProfileRepository {
  ProfileRepositoryImpl({
    required FirebaseAuth firebaseAuth,
    required FirebaseFirestore firestore,
  })  : _auth = firebaseAuth,
        _firestore = firestore;

  final FirebaseAuth _auth;
  final FirebaseFirestore _firestore;

  String get _currentUid => _auth.currentUser?.uid ?? (throw Exception('Authentication Session Required.'));

  @override
  Future<void> followUser(String targetUid) async {
    final batch = _firestore.batch();
    
    // Get current user profile details to store in target followers collection
    final currentDoc = await _firestore.collection('users').doc(_currentUid).get();
    final targetDoc = await _firestore.collection('users').doc(targetUid).get();
    
    if (!currentDoc.exists || !targetDoc.exists) return;
    
    final currentProfile = UserProfile.fromJson(currentDoc.data()!);
    final targetProfile = UserProfile.fromJson(targetDoc.data()!);

    // Write to /users/{currentUid}/following/{targetUid}
    final followingRef = _firestore
        .collection('users')
        .doc(_currentUid)
        .collection('following')
        .doc(targetUid);
    batch.set(followingRef, {
      'uid': targetUid,
      'displayName': targetProfile.displayName,
      'photoUrl': targetProfile.photoUrl,
      'establishedAt': FieldValue.serverTimestamp(),
    });

    // Write to /users/{targetUid}/followers/{currentUid}
    final followersRef = _firestore
        .collection('users')
        .doc(targetUid)
        .collection('followers')
        .doc(_currentUid);
    batch.set(followersRef, {
      'uid': _currentUid,
      'displayName': currentProfile.displayName,
      'photoUrl': currentProfile.photoUrl,
      'establishedAt': FieldValue.serverTimestamp(),
    });

    await batch.commit();
  }

  @override
  Future<void> unfollowUser(String targetUid) async {
    final batch = _firestore.batch();

    final followingRef = _firestore
        .collection('users')
        .doc(_currentUid)
        .collection('following')
        .doc(targetUid);
    batch.delete(followingRef);

    final followersRef = _firestore
        .collection('users')
        .doc(targetUid)
        .collection('followers')
        .doc(_currentUid);
    batch.delete(followersRef);

    await batch.commit();
  }

  @override
  Future<bool> isFollowing(String targetUid) async {
    final doc = await _firestore
        .collection('users')
        .doc(_currentUid)
        .collection('following')
        .doc(targetUid)
        .get();
    return doc.exists;
  }

  @override
  Future<List<UserProfile>> searchUsers(String query) async {
    if (query.trim().isEmpty) return [];

    final result = await _firestore
        .collection('users')
        .where('displayName', isGreaterThanOrEqualTo: query)
        .where('displayName', isLessThanOrEqualTo: '$query\uf8ff')
        .limit(20)
        .get();

    return result.docs.map((doc) => UserProfile.fromJson(doc.data())).toList();
  }

  @override
  Future<void> sendFriendRequest(String targetUid) async {
    final requestId = '${_currentUid}_$targetUid';
    await _firestore.collection('friend_requests').doc(requestId).set({
      'senderId': _currentUid,
      'receiverId': targetUid,
      'status': 'pending',
      'createdAt': FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }

  @override
  Future<void> rejectFriendRequest(String requestId) async {
    await _firestore.collection('friend_requests').doc(requestId).delete();
  }

  @override
  Future<void> acceptFriendRequest(String requestId) async {
    await _firestore.collection('friend_requests').doc(requestId).update({
      'status': 'accepted',
      'updatedAt': FieldValue.serverTimestamp(),
    });
    // Add additional mutual follow states as desired in backend triggers
  }

  @override
  Future<List<Map<String, dynamic>>> fetchAchievements(String uid) async {
    final result = await _firestore
        .collection('users')
        .doc(uid)
        .collection('achievements')
        .get();
    return result.docs.map((doc) => doc.data()).toList();
  }
}
