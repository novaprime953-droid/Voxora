class UserSettings {
  const UserSettings({
    required this.uid,
    this.pushEnabled = true,
    this.roomInvitesEnabled = true,
    this.eventRemindersEnabled = true,
    this.profilePublic = true,
    this.allowMessagesFrom = 'friends',
  });

  final String uid;
  final bool pushEnabled;
  final bool roomInvitesEnabled;
  final bool eventRemindersEnabled;
  final bool profilePublic;
  final String allowMessagesFrom;

  factory UserSettings.fromJson(Map<String, dynamic> json) {
    return UserSettings(
      uid: json['uid'] as String? ?? '',
      pushEnabled: json['pushEnabled'] as bool? ?? true,
      roomInvitesEnabled: json['roomInvitesEnabled'] as bool? ?? true,
      eventRemindersEnabled: json['eventRemindersEnabled'] as bool? ?? true,
      profilePublic: json['profilePublic'] as bool? ?? true,
      allowMessagesFrom: json['allowMessagesFrom'] as String? ?? 'friends',
    );
  }
}
