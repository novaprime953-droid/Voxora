# Owner Panel API Reference

## Authentication and authorization

Owner-scoped endpoints require either:

- `x-user-role: owner`, or
- `x-owner: true`

and optionally `x-user-id` for audit logging.

## Dashboard

- `GET /owner/dashboard`
- `GET /owner/realtime`
- `GET /owner/analytics/:scope` where `:scope` can be `revenue`, `coin`, `gifts`, `recharge`, `withdrawal`, `country`, `growth`, `rooms`, `hosts`, `agencies`, `server`, or `database`

## Users

- `GET /owner/users?page=1&limit=20&search=term`
- `POST /owner/users`
- `PUT /owner/users/:userId`
- `DELETE /owner/users/:userId`
- `POST /owner/users/:userId/restore`
- `POST /owner/users/:userId/suspend`
- `POST /owner/users/:userId/unsuspend`

## Rooms

- `GET /owner/rooms?page=1&limit=20&search=term`
- `PUT /owner/rooms/:roomId`
- `POST /owner/rooms/:roomId/lock`
- `POST /owner/rooms/:roomId/unlock`
- `POST /owner/rooms/:roomId/recover`

## Agencies and Hosts

- `GET /owner/agencies`
- `POST /owner/agencies`
- `GET /owner/hosts`
- `POST /owner/hosts/:hostId/approve`
- `POST /owner/hosts/:hostId/suspend`

## Finance and Commerce

- `GET /owner/finance`
- `GET /owner/transactions`
- `GET /owner/vip-plans`
- `GET /owner/store-catalog`

## Security and Notifications

- `GET /owner/security-events`
- `GET /owner/notifications`
- `POST /owner/notifications`

## Audit and Settings

- `GET /owner/audit-logs`
- `GET /owner/settings`
- `PUT /owner/settings`
