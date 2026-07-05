import '../entities/user_profile.dart';

abstract class AuthRepository {
  /// Stream that emits the current user's profile when authentication state changes.
  Stream<UserProfile?> get authStateChanges;

  /// Sign in using email and password.
  Future<UserProfile> signInWithEmailAndPassword(String email, String password);

  /// Create a new account with email, password, and display name.
  Future<UserProfile> signUpWithEmailAndPassword(
    String email,
    String password,
    String displayName,
  );

  /// Authenticate using Google OAuth.
  Future<UserProfile> signInWithGoogle();

  /// Log in as a temporary guest session.
  Future<UserProfile> signInAnonymously();

  /// Sign out the current session.
  Future<void> signOut();

  /// Fetch the user profile data directly from Firestore database.
  Future<UserProfile?> fetchUserProfile(String uid);
}
