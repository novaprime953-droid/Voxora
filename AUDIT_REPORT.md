# Voxora Project Audit Report

## Current State

- Flutter package manifest is now valid and dependencies are resolved in `pubspec.lock`.
- Feature-first structure exists under `lib/features`.
- Riverpod providers are used for auth, rooms, communities, profile search, services, and app shell state.
- Firebase bootstrap exists with Android and web options for project `voice-chat-84a6e`.
- Android platform scaffolding exists for package `com.y39ob.l3an9a`.
- Android Firebase config is installed at `android/app/google-services.json`.
- Firebase Hosting is configured to serve Flutter web output from `build/web`.
- Firebase CLI is installed, but deployment is blocked until `firebase login` is completed on this machine.
- Firebase CLI login is now complete and Hosting is deployed live.
- Live web URL returns HTTP 200: `https://voice-chat-84a6e.web.app`.
- Workspace comparison completed at a product-area level across Voxora, TalkRoom, and Extracted reference material. Extracted shows mature coverage for rooms, mic layouts, gifts, VIP/SVIP, wallet/recharge, store, moderation dialogs, rankings, community/social surfaces, and game/PK room patterns. TalkRoom is useful mainly as legacy Flutter scaffolding and platform setup reference.

## Implemented Architecture

- MVVM-style controllers using Riverpod `StateNotifier` and providers.
- Repository pattern for auth, profile/social, rooms, and communities.
- Central Firebase providers for Auth, Firestore, Functions, Analytics, and Messaging.
- Environment configuration through `config/env_dev.json`, `config/env_prod.json`, and Dart defines.
- Firebase App Check, Crashlytics hooks, and notification token registration service.
- LiveKit token generation boundary through Cloud Functions.

## Issues Fixed

- Empty `pubspec.yaml` replaced with a valid Flutter manifest.
- Broken `BoxDecoration.blurRadius` usage removed from app screens.
- Unimplemented Google sign-in replaced with `google_sign_in` + Firebase credential flow.
- Firestore timestamp parsing now handles `Timestamp`, `DateTime`, and ISO strings.
- LiveKit client usage updated to `Room(...).connect(...)`.
- Rooms, communities, VIP, notifications, settings, and store screens added.
- Firestore rules, Storage rules, indexes, Firebase Hosting config, and Functions skeleton added.
- Android Gradle/Firebase scaffold added for package `com.y39ob.l3an9a`.
- Room speaker requests, host promotion/demotion, room close, leave bookkeeping, and LiveKit token joins now have trusted Cloud Function boundaries.
- Gift sending now uses a backend transaction with sender debit, recipient credit, wallet ledger rows, gift feed rows, XP increments, and recipient notification creation.
- Firestore rules now prevent clients from directly mutating listener counts, speaker arrays, hand queues, room closure, wallet ledgers, gifts, moderation logs, AI logs, and XP ledger records.
- Firestore indexes now cover room feeds, community feeds, wallet history, room gifts, reports, notifications, and community-room queries.
- Admin dashboard callable added for users with `admin: true` custom claim or `users/{uid}.role == "admin"`.
- Flutter web/mobile Command Center added for admin-marked users, covering users, rooms, reports, moderation, analytics, VIP economy, payments, and notifications at an operations level.
- Home feed text normalized to ASCII punctuation.

## Implementation Roadmap

1. Backend authority: keep moving room, wallet, gifts, VIP, reports, and moderation mutations into Cloud Functions with transactional writes and audit trails.
2. Voice quality: add LiveKit reconnect UX, participant metadata sync, active speaker persistence, co-host roles, speaker queue screens, and host moderation controls in-room.
3. Social graph: implement friends/follows, direct message threads, community membership roles, invite links, search ranking, and notification fanout.
4. Economy: add verified purchase receipts, VIP subscriptions, store inventory, gift catalog management, refunds, chargeback handling, and anti-fraud limits.
5. Safety: add block lists, room bans, admin report workflows, rate limits, text/audio moderation hooks, and evidence attachment review.
6. Admin portal: expand Command Center into role-based dashboards with report actions, user sanctions, payment review, notification campaigns, analytics charts, and export tools.
7. Release hardening: enable Firebase Storage, upgrade project to Blaze for Functions, configure LiveKit/Gemini secrets, add release signing, add iOS Firebase options, and move the project out of OneDrive or fix Windows Developer Mode/file locks for reliable local Android builds.

## Build And Deploy Status

- `flutter analyze --no-pub`: passing.
- `flutter build apk --debug --no-pub`: passing.
- Debug APK: `build/app/outputs/flutter-apk/app-debug.apk`.
- `flutter build web --release --dart-define-from-file=config/env_prod.json --no-pub`: passing.
- Web output: `build/web`.
- `npm run build` in `functions`: passing.
- Firebase Hosting: deployed.
- Firestore rules: deployed.
- Storage rules: blocked until Firebase Storage is initialized in Console.
- Cloud Functions: blocked until project is upgraded to Blaze plan.
- Current verification after this pass:
  - `flutter analyze`: passing.
  - `npm run build` in `functions`: passing.
  - Android debug/release build verification is currently blocked locally by Windows/OneDrive file locks in Gradle intermediates and Flutter's Developer Mode symlink requirement after `flutter clean`.

## Remaining Risks

- Cloud Functions require Blaze plan because Google must enable Cloud Build and Artifact Registry.
- Android release signing still uses debug signing and must be replaced before Play Store release.
- iOS/macOS Firebase options are not configured.
- LiveKit backend secrets must be configured outside the repo:
  `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `LIVEKIT_WS_URL`.
- Gemini backend key must be configured outside the repo:
  `GEMINI_API_KEY`.
- Some advanced systems are frameworks/skeletons rather than fully deployed backend products:
  AI moderation, transcription, translation, recommendations, subscriptions, and purchase verification.
- Storage deploy requires opening Firebase Console > Storage > Get Started.
- New callable Functions must be deployed after Blaze is enabled; until deployment, installed clients will still see `NOT_FOUND` for newly added callables.
- Admin Command Center requires either a Firebase custom claim `admin: true` or `users/{uid}.role == "admin"`.
- Flutter web is the only admin portal source present in this checkout; no Next.js/Vercel admin source exists in the current Voxora working tree.

## Deployment Blockers

Storage deploy failed with:

```text
Firebase Storage has not been set up on project 'voice-chat-84a6e'.
```

Functions deploy failed with:

```text
Your project voice-chat-84a6e must be on the Blaze (pay-as-you-go) plan.
```
