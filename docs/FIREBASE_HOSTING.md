# Firebase Hosting

Voxora is configured for Firebase Hosting on project:

```text
voice-chat-84a6e
```

Hosting target:

```text
https://voice-chat-84a6e.web.app
```

## Build

```bash
flutter build web --release --dart-define-from-file=config/env_prod.json
```

## Deploy

```bash
firebase login
firebase deploy --only hosting --project voice-chat-84a6e
```

## Full Firebase Deploy

```bash
firebase deploy --project voice-chat-84a6e
```

## Current Local CLI Status

Firebase CLI is installed and authenticated.

```text
Current project: voice-chat-84a6e
Hosting URL: https://voice-chat-84a6e.web.app
Status: Deployed
```
