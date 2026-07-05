import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:voxora/features/auth/domain/entities/user_profile.dart';
import 'package:voxora/features/auth/domain/repository/auth_repository.dart';
import 'package:voxora/features/auth/presentation/controllers/auth_controller.dart';
import 'package:voxora/features/auth/presentation/views/profile_screen.dart';

final _profile = UserProfile(
  uid: 'u1',
  displayName: 'Liora Vale',
  handle: 'liora',
  createdAt: DateTime.utc(2024, 1, 1),
  updatedAt: DateTime.utc(2024, 1, 1),
  bio: 'Curating velvet room energy.',
  vipLevel: 7,
  coinBalance: 12500,
  level: 48,
  xp: 8400,
  badges: const ['host', 'verified'],
);

class _FakeAuthRepository implements AuthRepository {
  @override
  Stream<UserProfile?> get authStateChanges => Stream.value(_profile);

  @override
  Future<UserProfile> signInWithEmailAndPassword(
    String email,
    String password,
  ) {
    throw UnimplementedError();
  }

  @override
  Future<UserProfile> signUpWithEmailAndPassword(
    String email,
    String password,
    String displayName,
  ) {
    throw UnimplementedError();
  }

  @override
  Future<UserProfile> signInWithGoogle() {
    throw UnimplementedError();
  }

  @override
  Future<UserProfile> signInAnonymously() {
    throw UnimplementedError();
  }

  @override
  Future<void> signOut() {
    throw UnimplementedError();
  }

  @override
  Future<UserProfile?> fetchUserProfile(String uid) {
    throw UnimplementedError();
  }
}

void main() {
  testWidgets('Profile screen shows premium ME content', (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          authControllerProvider.overrideWith(
            (ref) => AuthController(ref, repository: _FakeAuthRepository()),
          ),
        ],
        child: const MaterialApp(home: ProfileScreen()),
      ),
    );

    await tester.pumpAndSettle(const Duration(seconds: 1));

    expect(find.text('ME'), findsOneWidget);
    expect(find.textContaining('VIP'), findsWidgets);
    expect(find.text('Store'), findsOneWidget);
  });
}
