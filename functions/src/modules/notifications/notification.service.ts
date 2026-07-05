import * as repo from './notification.repository'
import { logAction } from '../../lib/auditLog'

export async function listNotifications(userId: string) {
  return repo.listNotifications(userId)
}

export async function markRead(notificationId: string, actorId?: string) {
  const notification = await repo.markRead(notificationId)
  await logAction(actorId || null, 'mark_notification_read', { notificationId })
  return notification
}

export async function createNotification(userId: string, type: string, payload: any) {
  const notification = await repo.createNotification(userId, type, payload)
  await logAction(userId, 'create_notification', { type, payload })
  return notification
}

export default { listNotifications, markRead, createNotification }
