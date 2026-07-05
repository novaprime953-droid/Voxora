import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

import '../../../core/models/firestore_converters.dart';
import '../domain/gamification_models.dart';

class GamificationRepository {
  const GamificationRepository({
    required FirebaseAuth auth,
    required FirebaseFirestore firestore,
  })  : _auth = auth,
        _firestore = firestore;

  final FirebaseAuth _auth;
  final FirebaseFirestore _firestore;

  String get _uid {
    final uid = _auth.currentUser?.uid;
    if (uid == null) {
      throw Exception('Authentication required.');
    }
    return uid;
  }

  Stream<UserProgress> watchProgress() {
    return _firestore.collection('userProgress').doc(_uid).snapshots().map(
      (doc) {
        if (!doc.exists) {
          return UserProgress(
            uid: _uid,
            level: 1,
            xp: 0,
            currentStreak: 0,
            bestStreak: 0,
            updatedAt: DateTime.now(),
          );
        }
        return UserProgress.fromJson(documentData(doc));
      },
    );
  }

  Stream<List<Achievement>> watchAchievements() {
    return _firestore
        .collection('achievements')
        .doc(_uid)
        .collection('items')
        .orderBy('unlockedAt', descending: true)
        .limit(30)
        .snapshots()
        .map(
          (snapshot) => snapshot.docs
              .map((doc) => Achievement.fromJson(documentData(doc)))
              .toList(),
        );
  }
}
