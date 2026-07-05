import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:sentry_flutter/sentry_flutter.dart';

import '../core/theme/voxora_theme.dart';
import '../features/auth/presentation/controllers/auth_controller.dart';
import '../features/auth/presentation/views/login_screen.dart';
import '../features/auth/presentation/views/splash_screen.dart';
import '../features/home/presentation/views/home_shell_screen.dart';

class VoxoraApp extends StatelessWidget {
  const VoxoraApp({required this.firebaseInitialized, super.key});

  final bool firebaseInitialized;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Voxora',
      debugShowCheckedModeBanner: false,
      theme: getVoxoraTheme(),
      home: firebaseInitialized
          ? const AuthGate()
          : const FirebaseConfigurationScreen(),
    );
  }
}

class AuthGate extends ConsumerWidget {
  const AuthGate({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authControllerProvider);
    return authState.when(
      loading: () => const SplashScreen(),
      error: (error, stackTrace) => Scaffold(
        body: VoxoraShell(
          child: Center(
            child: Text(
              error.toString(),
              textAlign: TextAlign.center,
              style: VoxoraTypography.bodyMedium.copyWith(
                color: VoxoraColors.rose,
              ),
            ),
          ),
        ),
      ),
      data: (profile) =>
          profile == null ? const LoginScreen() : const HomeShellScreen(),
    );
  }
}

class FirebaseConfigurationScreen extends StatelessWidget {
  const FirebaseConfigurationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: VoxoraShell(
        child: Center(
          child: VoxoraGlassContainer(
            isGlowing: true,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('VOXORA', style: VoxoraTypography.display),
                const SizedBox(height: VoxoraSpacing.lg),
                Text(
                  'Firebase is not configured for this platform yet. Add Firebase platform files or run with --dart-define=ENABLE_FIREBASE=false for UI-only development.',
                  textAlign: TextAlign.center,
                  style: VoxoraTypography.bodyMedium,
                ),
                const SizedBox(height: 16),
                ElevatedButton(
                  onPressed: () async {
                    Sentry.captureMessage('Sentry test from Voxora app');
                    await Sentry.captureException(
                      Exception('Test exception from Voxora app'),
                      stackTrace: StackTrace.current,
                    );
                  },
                  child: const Text('Send Sentry test event'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
