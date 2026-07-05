import 'dart:async';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:google_sign_in/google_sign_in.dart';

import '../../../../core/providers/firebase_providers.dart';
import '../../../../core/providers/service_providers.dart';
import '../../data/repositories/auth_repository_impl.dart';
import '../../domain/entities/user_profile.dart';
import '../../domain/repository/auth_repository.dart';

final googleSignInProvider = Provider<GoogleSignIn>((ref) {
  return GoogleSignIn(scopes: const ['email', 'profile']);
});

final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepositoryImpl(
    firebaseAuth: ref.watch(firebaseAuthProvider),
    firestore: ref.watch(firestoreProvider),
    googleSignIn: ref.watch(googleSignInProvider),
  );
});

final authStateChangesProvider = StreamProvider<UserProfile?>((ref) {
  return ref.watch(authRepositoryProvider).authStateChanges;
});

class AuthController extends StateNotifier<AsyncValue<UserProfile?>> {
  AuthController(this._ref, {AuthRepository? repository})
    : super(const AsyncValue.loading()) {
    _repository = repository ?? _ref.read(authRepositoryProvider);
    _subscription = _repository.authStateChanges.listen(
      (profile) {
        state = AsyncValue.data(profile);
        if (profile != null) {
          unawaited(_registerDevice(profile.uid));
        }
      },
      onError: (Object error, StackTrace stackTrace) {
        state = AsyncValue.error(error, stackTrace);
      },
    );
  }

  final Ref _ref;
  StreamSubscription<UserProfile?>? _subscription;
  late final AuthRepository _repository;

  Future<void> signInWithEmailAndPassword(String email, String password) async {
    await _run(() => _repository.signInWithEmailAndPassword(email, password));
  }

  Future<void> signUpWithEmailAndPassword(
    String email,
    String password,
    String displayName,
  ) async {
    await _run(
      () =>
          _repository.signUpWithEmailAndPassword(email, password, displayName),
    );
  }

  Future<void> signInWithGoogle() async {
    await _run(_repository.signInWithGoogle);
  }

  Future<void> signInAnonymously() async {
    await _run(_repository.signInAnonymously);
  }

  Future<void> signOut() async {
    state = const AsyncValue.loading();
    await _repository.signOut();
    state = const AsyncValue.data(null);
  }

  Future<void> _run(Future<UserProfile> Function() operation) async {
    state = const AsyncValue.loading();
    try {
      final profile = await operation();
      state = AsyncValue.data(profile);
    } catch (error, stackTrace) {
      state = AsyncValue.error(error, stackTrace);
    }
  }

  Future<void> _registerDevice(String uid) async {
    try {
      await _ref.read(notificationServiceProvider).registerDevice(uid);
    } catch (_) {}
  }

  @override
  void dispose() {
    _subscription?.cancel();
    super.dispose();
  }
}

final authControllerProvider =
    StateNotifierProvider<AuthController, AsyncValue<UserProfile?>>((ref) {
      return AuthController(ref);
    });
