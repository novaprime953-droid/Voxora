import { query } from '../../lib/dbClient'

export async function listNotifications(userId: string) {
  const rows = await query('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId])
  return rows ?? []
}

export async function markRead(notificationId: string) {
  const rows = await query('UPDATE notifications SET read = true WHERE id = $1 RETURNING *', [notificationId])
  return rows?.[0] ?? null
}

export async function createNotification(userId: string, type: string, payload: any) {
  const rows = await query(
    'INSERT INTO notifications (user_id, type, payload, read, created_at) VALUES ($1, $2, $3, false, NOW()) RETURNING *',
    [userId, type, JSON.stringify(payload)],
  )
  return rows?.[0] ?? null
}

export default { listNotifications, markRead, createNotification }
