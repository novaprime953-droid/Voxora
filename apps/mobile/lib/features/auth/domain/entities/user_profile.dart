import '../../../../core/models/firestore_converters.dart';

class UserProfile {
  const UserProfile({
    required this.uid,
    required this.displayName,
    required this.handle,
    required this.createdAt,
    required this.updatedAt,
    this.email,
    this.photoUrl,
    this.bio = '',
    this.isGuest = false,
    this.vipLevel = 0,
    this.coinBalance = 0,
    this.level = 1,
    this.xp = 0,
    this.activeRoomId,
    this.badges = const [],
    this.frameId,
  });

  final String uid;
  final String displayName;
  final String handle;
  final String? email;
  final String? photoUrl;
  final String bio;
  final bool isGuest;
  final int vipLevel;
  final int coinBalance;
  final int level;
  final int xp;
  final String? activeRoomId;
  final List<String> badges;
  final String? frameId;
  final DateTime createdAt;
  final DateTime updatedAt;

  String get initials {
    final trimmed = displayName.trim();
    return trimmed.isEmpty ? 'V' : trimmed.substring(0, 1).toUpperCase();
  }

  UserProfile copyWith({
    String? uid,
    String? displayName,
    String? handle,
    String? email,
    String? photoUrl,
    String? bio,
    bool? isGuest,
    int? vipLevel,
    int? coinBalance,
    int? level,
    int? xp,
    String? activeRoomId,
    List<String>? badges,
    String? frameId,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return UserProfile(
      uid: uid ?? this.uid,
      displayName: displayName ?? this.displayName,
      handle: handle ?? this.handle,
      email: email ?? this.email,
      photoUrl: photoUrl ?? this.photoUrl,
      bio: bio ?? this.bio,
      isGuest: isGuest ?? this.isGuest,
      vipLevel: vipLevel ?? this.vipLevel,
      coinBalance: coinBalance ?? this.coinBalance,
      level: level ?? this.level,
      xp: xp ?? this.xp,
      activeRoomId: activeRoomId ?? this.activeRoomId,
      badges: badges ?? this.badges,
      frameId: frameId ?? this.frameId,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  factory UserProfile.fromJson(Map<String, dynamic> json) {
    final displayName = json['displayName'] as String? ?? 'Voxora Guest';
    return UserProfile(
      uid: json['uid'] as String? ?? json['id'] as String? ?? '',
      displayName: displayName,
      handle: json['handle'] as String? ?? _handleFromName(displayName),
      email: json['email'] as String?,
      photoUrl: json['photoUrl'] as String?,
      bio: json['bio'] as String? ?? '',
      isGuest: json['isGuest'] as bool? ?? false,
      vipLevel: (json['vipLevel'] as num?)?.toInt() ?? 0,
      coinBalance: (json['coinBalance'] as num?)?.toInt() ?? 0,
      level: (json['level'] as num?)?.toInt() ?? 1,
      xp: (json['xp'] as num?)?.toInt() ?? 0,
      activeRoomId: json['activeRoomId'] as String?,
      badges: List<String>.from(json['badges'] as List? ?? const []),
      frameId: json['frameId'] as String?,
      createdAt: readDateTime(json['createdAt']),
      updatedAt: readDateTime(json['updatedAt']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'uid': uid,
      'displayName': displayName,
      'handle': handle,
      'email': email,
      'photoUrl': photoUrl,
      'bio': bio,
      'isGuest': isGuest,
      'vipLevel': vipLevel,
      'coinBalance': coinBalance,
      'level': level,
      'xp': xp,
      'activeRoomId': activeRoomId,
      'badges': badges,
      'frameId': frameId,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }

  static String _handleFromName(String value) {
    final normalized = value
        .toLowerCase()
        .replaceAll(RegExp('[^a-z0-9]+'), '')
        .trim();
    return normalized.isEmpty ? 'voxora' : normalized;
  }
}
