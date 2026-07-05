import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart' as fb;
import 'package:google_sign_in/google_sign_in.dart';

import '../../domain/entities/user_profile.dart';
import '../../domain/repository/auth_repository.dart';

class AuthRepositoryImpl implements AuthRepository {
  AuthRepositoryImpl({
    required fb.FirebaseAuth firebaseAuth,
    required FirebaseFirestore firestore,
    required GoogleSignIn googleSignIn,
  })  : _auth = firebaseAuth,
        _firestore = firestore,
        _googleSignIn = googleSignIn;

  final fb.FirebaseAuth _auth;
  final FirebaseFirestore _firestore;
  final GoogleSignIn _googleSignIn;

  @override
  Stream<UserProfile?> get authStateChanges {
    return _auth.authStateChanges().asyncMap((user) async {
      if (user == null) {
        return null;
      }
      return _ensureProfile(user);
    });
  }

  @override
  Future<UserProfile?> fetchUserProfile(String uid) async {
    final doc = await _firestore.collection('users').doc(uid).get();
    if (!doc.exists || doc.data() == null) {
      return null;
    }
    return UserProfile.fromJson({...doc.data()!, 'uid': uid});
  }

  @override
  Future<UserProfile> signInWithEmailAndPassword(
    String email,
    String password,
  ) async {
    final credential = await _auth.signInWithEmailAndPassword(
      email: email,
      password: password,
    );
    return _ensureProfile(credential.user!);
  }

  @override
  Future<UserProfile> signUpWithEmailAndPassword(
    String email,
    String password,
    String displayName,
  ) async {
    final credential = await _auth.createUserWithEmailAndPassword(
      email: email,
      password: password,
    );
    await credential.user!.updateDisplayName(displayName);
    return _ensureProfile(credential.user!, displayName: displayName);
  }

  @override
  Future<UserProfile> signInWithGoogle() async {
    final account = await _googleSignIn.signIn();
    if (account == null) {
      throw Exception('Google sign-in was cancelled.');
    }

    final auth = await account.authentication;
    final credential = fb.GoogleAuthProvider.credential(
      accessToken: auth.accessToken,
      idToken: auth.idToken,
    );
    final result = await _auth.signInWithCredential(credential);
    return _ensureProfile(result.user!);
  }

  @override
  Future<UserProfile> signInAnonymously() async {
    final credential = await _auth.signInAnonymously();
    return _ensureProfile(
      credential.user!,
      displayName: 'Guest ${credential.user!.uid.substring(0, 5)}',
      isGuest: true,
    );
  }

  @override
  Future<void> signOut() async {
    await Future.wait([
      _googleSignIn.signOut(),
      _auth.signOut(),
    ]);
  }

  Future<UserProfile> _ensureProfile(
    fb.User user, {
    String? displayName,
    bool? isGuest,
  }) async {
    final existing = await fetchUserProfile(user.uid);
    if (existing != null) {
      return existing;
    }

    final now = DateTime.now();
    final name = displayName ??
        user.displayName ??
        user.email?.split('@').first ??
        'Voxora Guest';
    final handle = await _reserveHandle(name, user.uid);
    final profile = UserProfile(
      uid: user.uid,
      displayName: name,
      handle: handle,
      email: user.email,
      photoUrl: user.photoURL,
      isGuest: isGuest ?? user.isAnonymous,
      createdAt: now,
      updatedAt: now,
      badges: const ['founder'],
    );

    await _firestore.collection('users').doc(user.uid).set(profile.toJson());
    return profile;
  }

  Future<String> _reserveHandle(String displayName, String uid) async {
    final base = displayName
        .toLowerCase()
        .replaceAll(RegExp('[^a-z0-9]+'), '')
        .trim();
    final normalized = base.isEmpty ? 'voxora' : base;

    for (var i = 0; i < 5; i++) {
      final candidate = i == 0 ? normalized : '$normalized$i';
      final ref = _firestore.collection('usernames').doc(candidate);
      try {
        await _firestore.runTransaction((transaction) async {
          final snapshot = await transaction.get(ref);
          if (snapshot.exists) {
            throw FirebaseException(
              plugin: 'cloud_firestore',
              code: 'already-exists',
            );
          }
          transaction.set(ref, {
            'uid': uid,
            'createdAt': FieldValue.serverTimestamp(),
          });
        });
        return candidate;
      } on FirebaseException catch (error) {
        if (error.code != 'already-exists') {
          rethrow;
        }
      }
    }

    final fallback = '$normalized${uid.substring(0, 5)}';
    await _firestore.collection('usernames').doc(fallback).set({
      'uid': uid,
      'createdAt': FieldValue.serverTimestamp(),
    });
    return fallback;
  }
}
