import '../../../../core/models/firestore_converters.dart';

enum VoiceRoomType { public, private, stage, temporary, scheduled }

class VoiceRoom {
  const VoiceRoom({
    required this.id,
    required this.title,
    required this.hostId,
    required this.type,
    required this.createdAt,
    required this.livekitRoomName,
    this.topic = 'Social',
    this.isTemporary = true,
    this.scheduledFor,
    this.endedAt,
    this.activeSpeakers = const [],
    this.raisedHands = const [],
    this.listenerCount = 0,
    this.maxSpeakers = 8,
    this.communityId,
  });

  final String id;
  final String title;
  final String hostId;
  final VoiceRoomType type;
  final String topic;
  final bool isTemporary;
  final DateTime? scheduledFor;
  final DateTime? endedAt;
  final DateTime createdAt;
  final List<String> activeSpeakers;
  final List<String> raisedHands;
  final int listenerCount;
  final int maxSpeakers;
  final String livekitRoomName;
  final String? communityId;

  bool get isLive => endedAt == null;

  VoiceRoom copyWith({
    String? id,
    String? title,
    String? hostId,
    VoiceRoomType? type,
    String? topic,
    bool? isTemporary,
    DateTime? scheduledFor,
    DateTime? endedAt,
    DateTime? createdAt,
    List<String>? activeSpeakers,
    List<String>? raisedHands,
    int? listenerCount,
    int? maxSpeakers,
    String? livekitRoomName,
    String? communityId,
  }) {
    return VoiceRoom(
      id: id ?? this.id,
      title: title ?? this.title,
      hostId: hostId ?? this.hostId,
      type: type ?? this.type,
      topic: topic ?? this.topic,
      isTemporary: isTemporary ?? this.isTemporary,
      scheduledFor: scheduledFor ?? this.scheduledFor,
      endedAt: endedAt ?? this.endedAt,
      createdAt: createdAt ?? this.createdAt,
      activeSpeakers: activeSpeakers ?? this.activeSpeakers,
      raisedHands: raisedHands ?? this.raisedHands,
      listenerCount: listenerCount ?? this.listenerCount,
      maxSpeakers: maxSpeakers ?? this.maxSpeakers,
      livekitRoomName: livekitRoomName ?? this.livekitRoomName,
      communityId: communityId ?? this.communityId,
    );
  }

  factory VoiceRoom.fromJson(Map<String, dynamic> json) {
    final rawType = json['type'] as String? ?? 'public';
    return VoiceRoom(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? 'Untitled Room',
      hostId: json['hostId'] as String? ?? '',
      type: VoiceRoomType.values.firstWhere(
        (type) => type.name == rawType,
        orElse: () => VoiceRoomType.public,
      ),
      topic: json['topic'] as String? ?? 'Social',
      isTemporary: json['isTemporary'] as bool? ?? true,
      scheduledFor:
          json['scheduledFor'] == null ? null : readDateTime(json['scheduledFor']),
      endedAt: json['endedAt'] == null ? null : readDateTime(json['endedAt']),
      createdAt: readDateTime(json['createdAt']),
      activeSpeakers: List<String>.from(
        json['activeSpeakers'] as List? ?? const [],
      ),
      raisedHands: List<String>.from(json['raisedHands'] as List? ?? const []),
      listenerCount: (json['listenerCount'] as num?)?.toInt() ?? 0,
      maxSpeakers: (json['maxSpeakers'] as num?)?.toInt() ?? 8,
      livekitRoomName: json['livekitRoomName'] as String? ?? '',
      communityId: json['communityId'] as String?,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'hostId': hostId,
      'type': type.name,
      'topic': topic,
      'isTemporary': isTemporary,
      'scheduledFor': scheduledFor?.toIso8601String(),
      'endedAt': endedAt?.toIso8601String(),
      'createdAt': createdAt.toIso8601String(),
      'activeSpeakers': activeSpeakers,
      'raisedHands': raisedHands,
      'listenerCount': listenerCount,
      'maxSpeakers': maxSpeakers,
      'livekitRoomName': livekitRoomName,
      'communityId': communityId,
    };
  }
}

class RoomParticipantView {
  const RoomParticipantView({
    required this.uid,
    required this.name,
    required this.role,
    this.isMuted = true,
    this.isSpeaking = false,
  });

  final String uid;
  final String name;
  final String role;
  final bool isMuted;
  final bool isSpeaking;
}
