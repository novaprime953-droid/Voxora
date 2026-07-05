import 'package:firebase_crashlytics/firebase_crashlytics.dart';
import 'package:flutter/foundation.dart';

class AppLogger {
  const AppLogger();

  void info(String message, {Map<String, Object?> context = const {}}) {
    if (kDebugMode) {
      debugPrint('[Voxora] $message ${context.isEmpty ? '' : context}');
    }
  }

  void warning(String message, {Object? error, StackTrace? stackTrace}) {
    if (kDebugMode) {
      debugPrint('[Voxora][warning] $message ${error ?? ''}');
    }
    if (error != null) {
      FirebaseCrashlytics.instance.recordError(error, stackTrace);
    }
  }

  void fatal(Object error, StackTrace stackTrace) {
    FirebaseCrashlytics.instance.recordError(error, stackTrace, fatal: true);
  }
}
