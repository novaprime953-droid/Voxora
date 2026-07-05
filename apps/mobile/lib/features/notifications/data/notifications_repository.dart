import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

import '../../../core/models/firestore_converters.dart';
import '../domain/notification_models.dart';

class NotificationsRepository {
  const NotificationsRepository({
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

  Stream<List<VoxoraNotification>> watchNotifications() {
    return _firestore
        .collection('notifications')
        .doc(_uid)
        .collection('items')
        .orderBy('createdAt', descending: true)
        .limit(50)
        .snapshots()
        .map(
          (snapshot) => snapshot.docs
              .map((doc) => VoxoraNotification.fromJson(documentData(doc)))
              .toList(),
        );
  }

  Future<void> markRead(String notificationId) {
    return _firestore
        .collection('notifications')
        .doc(_uid)
        .collection('items')
        .doc(notificationId)
        .set({'read': true}, SetOptions(merge: true));
  }
}
