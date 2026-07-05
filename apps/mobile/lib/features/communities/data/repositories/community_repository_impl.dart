import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

import '../../../../core/models/firestore_converters.dart';
import '../../domain/entities/community.dart';
import '../../domain/repository/community_repository.dart';

class CommunityRepositoryImpl implements CommunityRepository {
  CommunityRepositoryImpl({
    required FirebaseAuth firebaseAuth,
    required FirebaseFirestore firestore,
  })  : _auth = firebaseAuth,
        _firestore = firestore;

  final FirebaseAuth _auth;
  final FirebaseFirestore _firestore;

  String get _currentUid {
    final uid = _auth.currentUser?.uid;
    if (uid == null) {
      throw Exception('Authentication required.');
    }
    return uid;
  }

  @override
  Stream<List<Community>> get communities {
    return _firestore
        .collection('communities')
        .orderBy('memberCount', descending: true)
        .limit(50)
        .snapshots()
        .asyncMap((snapshot) async {
      final uid = _auth.currentUser?.uid;
      final communities = <Community>[];
      for (final doc in snapshot.docs) {
        var community = Community.fromJson(documentData(doc));
        if (uid != null) {
          final member = await doc.reference.collection('members').doc(uid).get();
          if (member.exists) {
            community = community.copyWith(
              myRole: CommunityRole.values.firstWhere(
                (role) => role.name == member.data()?['role'],
                orElse: () => CommunityRole.member,
              ),
            );
          }
        }
        communities.add(community);
      }
      return communities;
    });
  }

  @override
  Future<Community> createCommunity({
    required String name,
    required String description,
  }) async {
    final communityId = _firestore.collection('communities').doc().id;
    final now = DateTime.now();
    final slug = _slugify(name);
    final community = Community(
      id: communityId,
      name: name.trim(),
      slug: '$slug-${communityId.substring(0, 5)}',
      description: description.trim(),
      ownerId: _currentUid,
      createdAt: now,
      myRole: CommunityRole.owner,
    );

    final communityRef = _firestore.collection('communities').doc(communityId);
    final batch = _firestore.batch();
    batch.set(communityRef, community.toJson());
    batch.set(communityRef.collection('members').doc(_currentUid), {
      'uid': _currentUid,
      'role': CommunityRole.owner.name,
      'joinedAt': FieldValue.serverTimestamp(),
      'mutedUntil': null,
      'banned': false,
    });
    await batch.commit();
    return community;
  }

  @override
  Future<void> joinCommunity(String communityId) async {
    final communityRef = _firestore.collection('communities').doc(communityId);
    final memberRef = communityRef.collection('members').doc(_currentUid);
    await _firestore.runTransaction((transaction) async {
      final member = await transaction.get(memberRef);
      if (member.exists) {
        return;
      }
      transaction.set(memberRef, {
        'uid': _currentUid,
        'role': CommunityRole.member.name,
        'joinedAt': FieldValue.serverTimestamp(),
        'mutedUntil': null,
        'banned': false,
      });
      transaction.update(communityRef, {
        'memberCount': FieldValue.increment(1),
      });
    });
  }

  @override
  Future<void> leaveCommunity(String communityId) async {
    final communityRef = _firestore.collection('communities').doc(communityId);
    final memberRef = communityRef.collection('members').doc(_currentUid);
    await _firestore.runTransaction((transaction) async {
      final member = await transaction.get(memberRef);
      if (!member.exists || member.data()?['role'] == CommunityRole.owner.name) {
        return;
      }
      transaction.delete(memberRef);
      transaction.update(communityRef, {
        'memberCount': FieldValue.increment(-1),
      });
    });
  }

  @override
  Future<void> postAnnouncement(
    String communityId,
    String title,
    String body,
  ) async {
    final member = await _firestore
        .collection('communities')
        .doc(communityId)
        .collection('members')
        .doc(_currentUid)
        .get();
    final role = member.data()?['role'] as String?;
    final canModerate = role == CommunityRole.owner.name ||
        role == CommunityRole.admin.name ||
        role == CommunityRole.moderator.name;
    if (!canModerate) {
      throw Exception('Only community moderators can post announcements.');
    }

    await _firestore
        .collection('communities')
        .doc(communityId)
        .collection('announcements')
        .add({
      'title': title.trim(),
      'body': body.trim(),
      'authorId': _currentUid,
      'createdAt': FieldValue.serverTimestamp(),
    });
  }

  @override
  Stream<List<Map<String, dynamic>>> announcements(String communityId) {
    return _firestore
        .collection('communities')
        .doc(communityId)
        .collection('announcements')
        .orderBy('createdAt', descending: true)
        .limit(30)
        .snapshots()
        .map((snapshot) => snapshot.docs.map(documentData).toList());
  }

  String _slugify(String value) {
    final slug = value.toLowerCase().replaceAll(RegExp('[^a-z0-9]+'), '-');
    return slug.replaceAll(RegExp('(^-|-\$)'), '').trim();
  }
}
