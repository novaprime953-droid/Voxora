# LiveKit Setup

## Voxora LiveKit Cloud

```text
LIVEKIT_URL=wss://voxora-cuw8m7ay.livekit.cloud
```

## Firebase Functions Secrets

Set these after the Firebase project is upgraded to Blaze:

```bash
firebase functions:secrets:set LIVEKIT_API_KEY --project voice-chat-84a6e
firebase functions:secrets:set LIVEKIT_API_SECRET --project voice-chat-84a6e
firebase functions:secrets:set LIVEKIT_URL --project voice-chat-84a6e
```

The API key and API secret must never be committed to the repo or exposed in
Flutter client code.
