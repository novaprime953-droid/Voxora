# General Manager Panel API Reference

## Authentication and authorization

Manager-scoped endpoints require either:

- `x-user-role: manager`, `general_manager`, or `owner`, or
- `x-manager: true`

and optionally `x-user-id` for audit logging.

## Dashboard

- `GET /manager/dashboard`

## User operations

- `GET /manager/users`
- `PUT /manager/users/:userId/profile`
- `POST /manager/users/:userId/suspend`
- `POST /manager/users/:userId/unsuspend`
- `POST /manager/users/:userId/ban`
- `POST /manager/users/:userId/mute`
- `POST /manager/users/:userId/unmute`
- `POST /manager/users/:userId/reset-password`
- `POST /manager/users/:userId/verify`
- `POST /manager/users/:userId/kyc/approve`

## Room operations

- `GET /manager/rooms`
- `POST /manager/rooms/:roomId/lock`
- `POST /manager/rooms/:roomId/unlock`
- `POST /manager/rooms/:roomId/close`
- `POST /manager/rooms/:roomId/recover`

## Host and agency oversight

- `GET /manager/hosts`
- `POST /manager/hosts/:hostId/approve`
- `POST /manager/hosts/:hostId/suspend`
- `POST /manager/hosts/:hostId/restore`
- `GET /manager/agencies`
- `POST /manager/agencies/:agencyId/approve`
- `POST /manager/agencies/:agencyId/suspend`

## Reports and escalations

- `GET /manager/reports`
- `POST /manager/reports/:reportId/resolve`
- `POST /manager/reports/:reportId/reject`
- `POST /manager/reports/:reportId/escalate`

## Events, notifications, analytics, tasks

- `GET /manager/events`
- `POST /manager/events`
- `GET /manager/notifications`
- `POST /manager/notifications`
- `GET /manager/analytics`
- `GET /manager/tasks`
- `POST /manager/tasks`
