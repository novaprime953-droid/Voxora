import 'package:cloud_firestore/cloud_firestore.dart';

DateTime readDateTime(Object? value) {
  if (value is Timestamp) {
    return value.toDate();
  }
  if (value is DateTime) {
    return value;
  }
  if (value is String) {
    return DateTime.tryParse(value) ?? DateTime.fromMillisecondsSinceEpoch(0);
  }
  return DateTime.fromMillisecondsSinceEpoch(0);
}

Map<String, dynamic> documentData(DocumentSnapshot<Map<String, dynamic>> doc) {
  return {
    ...?doc.data(),
    'id': doc.id,
  };
}
