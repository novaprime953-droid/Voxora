import '../../../core/models/firestore_converters.dart';

class UserProgress {
  const UserProgress({
    required this.uid,
    required this.level,
    required this.xp,
    required this.currentStreak,
    required this.bestStreak,
    required this.updatedAt,
  });

  final String uid;
  final int level;
  final int xp;
  final int currentStreak;
  final int bestStreak;
  final DateTime updatedAt;

  factory UserProgress.fromJson(Map<String, dynamic> json) {
    return UserProgress(
      uid: json['uid'] as String? ?? '',
      level: (json['level'] as num?)?.toInt() ?? 1,
      xp: (json['xp'] as num?)?.toInt() ?? 0,
      currentStreak: (json['currentStreak'] as num?)?.toInt() ?? 0,
      bestStreak: (json['bestStreak'] as num?)?.toInt() ?? 0,
      updatedAt: readDateTime(json['updatedAt']),
    );
  }
}

class Achievement {
  const Achievement({
    required this.id,
    required this.title,
    required this.description,
    required this.unlockedAt,
    this.iconName = 'verified',
  });

  final String id;
  final String title;
  final String description;
  final String iconName;
  final DateTime unlockedAt;

  factory Achievement.fromJson(Map<String, dynamic> json) {
    return Achievement(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      iconName: json['iconName'] as String? ?? 'verified',
      unlockedAt: readDateTime(json['unlockedAt']),
    );
  }
}
