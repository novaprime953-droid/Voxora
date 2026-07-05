import '../../../../core/models/firestore_converters.dart';

enum CommunityRole { owner, admin, moderator, member, guest }

class Community {
  const Community({
    required this.id,
    required this.name,
    required this.description,
    required this.ownerId,
    required this.createdAt,
    this.slug = '',
    this.memberCount = 1,
    this.roomCount = 0,
    this.visibility = 'public',
    this.myRole = CommunityRole.guest,
  });

  final String id;
  final String name;
  final String slug;
  final String description;
  final String ownerId;
  final DateTime createdAt;
  final int memberCount;
  final int roomCount;
  final String visibility;
  final CommunityRole myRole;

  bool get canModerate =>
      myRole == CommunityRole.owner ||
      myRole == CommunityRole.admin ||
      myRole == CommunityRole.moderator;

  Community copyWith({
    String? id,
    String? name,
    String? slug,
    String? description,
    String? ownerId,
    DateTime? createdAt,
    int? memberCount,
    int? roomCount,
    String? visibility,
    CommunityRole? myRole,
  }) {
    return Community(
      id: id ?? this.id,
      name: name ?? this.name,
      slug: slug ?? this.slug,
      description: description ?? this.description,
      ownerId: ownerId ?? this.ownerId,
      createdAt: createdAt ?? this.createdAt,
      memberCount: memberCount ?? this.memberCount,
      roomCount: roomCount ?? this.roomCount,
      visibility: visibility ?? this.visibility,
      myRole: myRole ?? this.myRole,
    );
  }

  factory Community.fromJson(Map<String, dynamic> json) {
    final role = json['myRole'] as String?;
    return Community(
      id: json['id'] as String? ?? '',
      name: json['name'] as String? ?? 'Untitled Community',
      slug: json['slug'] as String? ?? '',
      description: json['description'] as String? ?? '',
      ownerId: json['ownerId'] as String? ?? '',
      createdAt: readDateTime(json['createdAt']),
      memberCount: (json['memberCount'] as num?)?.toInt() ?? 1,
      roomCount: (json['roomCount'] as num?)?.toInt() ?? 0,
      visibility: json['visibility'] as String? ?? 'public',
      myRole: CommunityRole.values.firstWhere(
        (value) => value.name == role,
        orElse: () => CommunityRole.guest,
      ),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'slug': slug,
      'description': description,
      'ownerId': ownerId,
      'createdAt': createdAt.toIso8601String(),
      'memberCount': memberCount,
      'roomCount': roomCount,
      'visibility': visibility,
    };
  }
}
