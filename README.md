# Voxora

Voxora is a premium Flutter voice social platform built with Firebase, Riverpod,
Firestore, Cloud Functions, Firebase Hosting, and LiveKit.

## Firebase Project

- Project name: `Voxora`
- Project ID: `voice-chat-84a6e`
- Project number: `830930857825`
- Android package: `com.y39ob.l3an9a`
- Android app ID: `1:830930857825:android:1ef2b5d341ab88f80c1f20`
- Web app ID: `1:830930857825:web:c6e2eeb79e2675720c1f20`
- Hosting URL: `https://voice-chat-84a6e.web.app`

## Local Setup

```bash
flutter pub get
flutter run --dart-define-from-file=config/env_dev.json
```

Android Firebase config must exist at:

```text
android/app/google-services.json
```

## Web Build

```bash
flutter build web --release --dart-define-from-file=config/env_prod.json
```

Firebase Hosting serves the Flutter web build from:

```text
build/web
```

## Deploy

Login once:

```bash
firebase login
```

Deploy all configured Firebase resources:

```bash
firebase deploy --project voice-chat-84a6e
```

Deploy only Hosting:

```bash
firebase deploy --only hosting --project voice-chat-84a6e
```

Deploy rules and indexes:

```bash
firebase deploy --only firestore,storage --project voice-chat-84a6e
```

Deploy Cloud Functions:

```bash
cd functions
npm install
npm run build
cd ..
firebase deploy --only functions --project voice-chat-84a6e
```

## Gemini AI

Gemini is used only from Cloud Functions. Do not put the API key in Flutter
client code.

For local/emulator testing:

```bash
set GEMINI_API_KEY=your_key_here
```

For production, configure it as a backend secret/environment value before
deploying Functions.

## Production Notes

- LiveKit secrets must be configured as Firebase Functions secrets:
  `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `LIVEKIT_URL`.
- Current LiveKit WebSocket URL:
  `wss://voxora-cuw8m7ay.livekit.cloud`.
- Android release signing currently uses debug signing as a placeholder.
- Apple Firebase options are not configured yet.
- Run `flutter analyze` and release builds before store submission.
