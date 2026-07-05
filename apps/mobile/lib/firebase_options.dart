import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/foundation.dart'
    show TargetPlatform, defaultTargetPlatform, kIsWeb;

class DefaultFirebaseOptions {
  const DefaultFirebaseOptions._();

  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      return web;
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return android;
      case TargetPlatform.iOS:
      case TargetPlatform.macOS:
        throw UnsupportedError(
          'Firebase options for Apple platforms have not been configured.',
        );
      case TargetPlatform.windows:
      case TargetPlatform.linux:
        throw UnsupportedError(
          'Firebase options for this desktop platform have not been configured.',
        );
      case TargetPlatform.fuchsia:
        throw UnsupportedError('Firebase is not configured for Fuchsia.');
    }
  }

  static const FirebaseOptions web = FirebaseOptions(
    apiKey: 'AIzaSyAeGBZi438FQL0mEZ1QXfPO9Qhg52nSMSs',
    appId: '1:830930857825:web:c6e2eeb79e2675720c1f20',
    messagingSenderId: '830930857825',
    projectId: 'voice-chat-84a6e',
    authDomain: 'voice-chat-84a6e.firebaseapp.com',
    storageBucket: 'voice-chat-84a6e.firebasestorage.app',
    measurementId: 'G-SXM8P1NJNG',
  );

  static const FirebaseOptions android = FirebaseOptions(
    apiKey: 'AIzaSyCizqUi2tN7xIRWHpQDSWLm4CVquPmUg4A',
    appId: '1:830930857825:android:1ef2b5d341ab88f80c1f20',
    messagingSenderId: '830930857825',
    projectId: 'voice-chat-84a6e',
    storageBucket: 'voice-chat-84a6e.firebasestorage.app',
  );
}
