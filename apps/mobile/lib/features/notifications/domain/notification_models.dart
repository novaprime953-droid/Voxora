import '../../../core/models/firestore_converters.dart';

enum VoxoraNotificationType { follow, room, event, gift, system }

class VoxoraNotification {
  const VoxoraNotification({
    required this.id,
    required this.type,
    required this.title,
    required this.body,
    required this.createdAt,
    this.deepLink,
    this.read = false,
  });

  final String id;
  final VoxoraNotificationType type;
  final String title;
  final String body;
  final String? deepLink;
  final bool read;
  final DateTime createdAt;

  factory VoxoraNotification.fromJson(Map<String, dynamic> json) {
    final rawType = json['type'] as String? ?? 'system';
    return VoxoraNotification(
      id: json['id'] as String? ?? '',
      type: VoxoraNotificationType.values.firstWhere(
        (type) => type.name == rawType,
        orElse: () => VoxoraNotificationType.system,
      ),
      title: json['title'] as String? ?? '',
      body: json['body'] as String? ?? '',
      deepLink: json['deepLink'] as String?,
      read: json['read'] as bool? ?? false,
      createdAt: readDateTime(json['createdAt']),
    );
  }
}
