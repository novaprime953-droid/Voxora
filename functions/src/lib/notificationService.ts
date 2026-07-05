import { query } from './dbClient'

export async function sendInAppNotification(toUserId: string, type: string, payload: any) {
  const createdAt = new Date().toISOString()
  const stmt = `INSERT INTO notifications (user_id, type, payload, read, created_at) VALUES ($1, $2, $3, false, $4)`
  await query(stmt, [toUserId, type, JSON.stringify(payload), createdAt])
}

export async function sendPushNotification(toUserId: string, title: string, body: string, data: any = {}) {
  // Push provider integration should be added here (FCM, APNs, etc.)
  // For now, create a notification row and rely on worker to send pushes.
  await sendInAppNotification(toUserId, 'push', { title, body, data })
}

export default { sendInAppNotification, sendPushNotification }
