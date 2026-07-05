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
