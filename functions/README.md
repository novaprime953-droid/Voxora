# Voxora Functions Backend

This backend now uses a Supabase-first architecture for real API handlers.

## Structure

- `src/app.ts` mounts routers
- `src/api/authApi.ts` exposes auth endpoints
- `src/routes/health.ts` exposes health checks
- `src/routes/users.ts` exposes profile endpoints
- `src/modules/*` contain repository/service/controller layers
- `src/lib/*` provide shared Supabase, DB, audit, and notification utilities

## Build

```bash
npm run build
```

## Owner Panel API

The backend now exposes owner-scoped endpoints under `/owner` for dashboard metrics, analytics, users, rooms, agencies, hosts, finance, notifications, audit logs, and settings.

Required headers for owner routes:

- `x-user-id`: actor identifier
- `x-user-role`: must be `owner`
- `x-owner`: set to `true` as a fallback guard

Key routes:

- `GET /owner/dashboard`
- `GET /owner/realtime`
- `GET /owner/analytics/:scope`
- `GET /owner/users`, `POST /owner/users`
- `PUT /owner/users/:userId`, `DELETE /owner/users/:userId`
- `POST /owner/users/:userId/suspend`, `POST /owner/users/:userId/unsuspend`
- `GET /owner/rooms`, `POST /owner/rooms/:roomId/lock`, `POST /owner/rooms/:roomId/unlock`
- `GET /owner/finance`, `GET /owner/transactions`
- `GET /owner/audit-logs`, `GET /owner/settings`

See [OWNER_PANEL_API.md](OWNER_PANEL_API.md) for a fuller endpoint reference.

## General Manager Panel API

The backend also exposes general-manager-scoped routes under `/manager` for operations, moderation, room management, host and agency oversight, reports, events, notifications, analytics, and tasks.

Required headers for manager routes:

- `x-user-id`: actor identifier
- `x-user-role`: must be `manager`, `general_manager`, or `owner`
- `x-manager`: set to `true` as a fallback guard

Key routes:

- `GET /manager/dashboard`
- `GET /manager/users`, `POST /manager/users/:userId/suspend`
- `POST /manager/users/:userId/ban`, `POST /manager/users/:userId/mute`
- `POST /manager/users/:userId/reset-password`, `POST /manager/users/:userId/verify`
- `GET /manager/rooms`, `POST /manager/rooms/:roomId/lock`
- `GET /manager/hosts`, `GET /manager/agencies`
- `GET /manager/reports`, `POST /manager/reports/:reportId/escalate`
- `GET /manager/events`, `POST /manager/events`
- `GET /manager/analytics`, `GET /manager/tasks`

See [MANAGER_PANEL_API.md](MANAGER_PANEL_API.md) for the full endpoint reference.
