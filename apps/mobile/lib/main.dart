import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:sentry_flutter/sentry_flutter.dart';

import 'app/voxora_app.dart';
import 'core/firebase/firebase_bootstrap.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  final firebase = await bootstrapFirebase();

  await SentryFlutter.init(
    (options) {
      options.dsn =
          'https://664b1c4008cb1001bd71b1f30d14effb@o4511360599195648.ingest.us.sentry.io/4511681205895168';
      options.tracesSampleRate = 1.0;
      options.debug = true;
      options.environment = 'development';
      options.attachThreads = true;
      options.attachStacktrace = true;
    },
    appRunner: () => runApp(
      ProviderScope(
        child: VoxoraApp(firebaseInitialized: firebase.initialized),
      ),
    ),
  );
}
