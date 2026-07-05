import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';

class ReportsRepository {
  const ReportsRepository({
    required FirebaseAuth auth,
    required FirebaseFirestore firestore,
  })  : _auth = auth,
        _firestore = firestore;

  final FirebaseAuth _auth;
  final FirebaseFirestore _firestore;

  Future<void> submitReport({
    required String targetType,
    required String targetId,
    required String reason,
  }) {
    final uid = _auth.currentUser?.uid;
    if (uid == null) {
      throw Exception('Authentication required.');
    }
    return _firestore.collection('reports').add({
      'reporterUid': uid,
      'targetType': targetType,
      'targetId': targetId,
      'reason': reason,
      'createdAt': FieldValue.serverTimestamp(),
      'status': 'open',
    });
  }
}
