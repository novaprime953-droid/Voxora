import '../../../core/models/firestore_converters.dart';

class MessageThread {
  const MessageThread({
    required this.id,
    required this.memberUids,
    required this.updatedAt,
    this.lastMessage,
    this.unreadCounts = const {},
  });

  final String id;
  final List<String> memberUids;
  final String? lastMessage;
  final Map<String, int> unreadCounts;
  final DateTime updatedAt;

  factory MessageThread.fromJson(Map<String, dynamic> json) {
    return MessageThread(
      id: json['id'] as String? ?? '',
      memberUids: List<String>.from(json['memberUids'] as List? ?? const []),
      lastMessage: json['lastMessage'] as String?,
      unreadCounts: Map<String, int>.from(json['unreadCounts'] as Map? ?? {}),
      updatedAt: readDateTime(json['updatedAt']),
    );
  }
}

class ChatMessage {
  const ChatMessage({
    required this.id,
    required this.senderUid,
    required this.body,
    required this.createdAt,
  });

  final String id;
  final String senderUid;
  final String body;
  final DateTime createdAt;

  factory ChatMessage.fromJson(Map<String, dynamic> json) {
    return ChatMessage(
      id: json['id'] as String? ?? '',
      senderUid: json['senderUid'] as String? ?? '',
      body: json['body'] as String? ?? '',
      createdAt: readDateTime(json['createdAt']),
    );
  }
}
