import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'firebase_providers.dart';
import '../config/app_environment.dart';
import '../services/app_logger.dart';
import '../services/notification_service.dart';
import '../services/voxora_api_client.dart';

final appLoggerProvider = Provider<AppLogger>((ref) {
  return const AppLogger();
});

final notificationServiceProvider = Provider<NotificationService>((ref) {
  return NotificationService(
    messaging: ref.watch(messagingProvider),
    firestore: ref.watch(firestoreProvider),
  );
});

final voxoraApiClientProvider = Provider<VoxoraApiClient>((ref) {
  return VoxoraApiClient(
    auth: ref.watch(firebaseAuthProvider),
    environment: AppEnvironment.current,
  );
});
