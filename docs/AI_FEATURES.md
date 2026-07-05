# Voxora AI Features

## Goals

- Keep rooms safe.
- Improve accessibility.
- Reduce moderation workload.
- Avoid expensive always-on AI processing.

## Architecture

```text
LiveKit webhook / room event
  -> Cloud Function
  -> queue lightweight job
  -> sample or batch audio/text metadata
  -> AI provider or self-hosted model
  -> moderation/transcript/summary result
  -> Firestore read model
```

## Gemini Setup

The Flutter app calls Cloud Functions:

```text
generateRoomIdeas
moderateText
```

The Functions backend reads:

```text
GEMINI_API_KEY
```

Never store the Gemini key inside Flutter, web assets, Firestore, or Remote
Config.

## AI Moderation

- Run cheap rule filters first: blocked words, repeated spam, report velocity.
- Escalate only suspicious rooms/messages to AI moderation.
- Store moderation result under `moderationReviews/{reviewId}`.
- Never expose raw moderation prompts to clients.

## AI Transcription

- Opt-in per room.
- Generate short rolling transcript chunks.
- Use TTL for raw transcript fragments.
- Keep summaries longer than raw transcripts.

## AI Translation

- Translate only requested languages.
- Cache translated transcript chunks by `roomId + language + chunkId`.
- Prefer event/community rooms over casual rooms to control cost.

## AI Room Summaries

- Generate at room end.
- Inputs: room metadata, transcript chunks, audience milestones, topics.
- Output: title, bullets, action items, share card text.

## AI Recommendations

- Start with non-AI ranking:
  follows, communities, language, region, room activity, retention.
- Add embeddings later for rooms, communities, and user interests.
- Refresh recommendations asynchronously, not during app startup.

## Cost Controls

- Use sampling and thresholds.
- Batch jobs.
- TTL raw artifacts.
- Prioritize VIP/event/community rooms.
- Cache summaries and translations.
