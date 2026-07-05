import '../../../core/models/firestore_converters.dart';

class UserReport {
  const UserReport({
    required this.id,
    required this.reporterUid,
    required this.targetType,
    required this.targetId,
    required this.reason,
    required this.createdAt,
  });

  final String id;
  final String reporterUid;
  final String targetType;
  final String targetId;
  final String reason;
  final DateTime createdAt;

  factory UserReport.fromJson(Map<String, dynamic> json) {
    return UserReport(
      id: json['id'] as String? ?? '',
      reporterUid: json['reporterUid'] as String? ?? '',
      targetType: json['targetType'] as String? ?? '',
      targetId: json['targetId'] as String? ?? '',
      reason: json['reason'] as String? ?? '',
      createdAt: readDateTime(json['createdAt']),
    );
  }
}
