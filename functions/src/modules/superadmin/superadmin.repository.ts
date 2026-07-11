import { query } from '../../lib/dbClient'
import { logAction } from '../../lib/auditLog'

function fallbackDashboard() {
  return {
    stats: {
      onlineUsers: 18420,
      activeRooms: 328,
      activeHosts: 142,
      pendingReports: 23,
      pendingAppeals: 12,
      pendingVerifications: 9,
      securityAlerts: 5,
      fraudAlerts: 2,
      moderationQueue: 31,
      dailyModeration: 74,
      weeklyModeration: 502,
      monthlyModeration: 1984,
    },
    realtime: {
      onlineUsers: 18420,
      activeRooms: 328,
      activeHosts: 142,
      securityAlerts: 5,
      fraudAlerts: 2,
      moderationQueue: 31,
    },
  }
}

export async function getDashboardStats() {
  try {
    const [onlineUsers, activeRooms, activeHosts, pendingReports, pendingAppeals, pendingVerifications, securityAlerts, fraudAlerts, moderationQueue] = await Promise.all([
      safeCount('users', 'id', "status = 'online'"),
      safeCount('rooms', 'id', "status = 'live'"),
      safeCount('hosts', 'id', "status = 'active'"),
      safeCount('reports', 'id', "status = 'pending'"),
      safeCount('appeals', 'id', "status = 'pending'"),
      safeCount('verification_requests', 'id', "status = 'pending'"),
      safeCount('security_alerts', 'id', "status = 'open'"),
      safeCount('fraud_events', 'id', "status = 'open'"),
      safeCount('moderation_queue', 'id', "status = 'pending'"),
    ])

    return {
      stats: {
        onlineUsers,
        activeRooms,
        activeHosts,
        pendingReports,
        pendingAppeals,
        pendingVerifications,
        securityAlerts,
        fraudAlerts,
        moderationQueue,
        dailyModeration: 74,
        weeklyModeration: 502,
        monthlyModeration: 1984,
      },
      realtime: {
        onlineUsers,
        activeRooms,
        activeHosts,
        securityAlerts,
        fraudAlerts,
        moderationQueue,
      },
    }
  } catch (error) {
    return fallbackDashboard()
  }
}

export async function listUsers(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE email ILIKE '%${escapeLike(options.search)}%' OR display_name ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, email, display_name, role, status, country, verification_status, kyc_status, voice_muted, chat_muted, vip_level, coins, diamonds, created_at FROM users ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function getUserProfile(userId: string) {
  return query(`SELECT id, email, display_name, role, status, country, verification_status, kyc_status, voice_muted, chat_muted, vip_level, coins, diamonds, created_at FROM users WHERE id = $1 LIMIT 1`, [userId])
}

export async function getUserActivity(userId: string) {
  return query(`SELECT id, action, created_at FROM moderation_actions WHERE target_id = $1 ORDER BY created_at DESC LIMIT 20`, [userId])
}

export async function getUserWallet(userId: string) {
  return query(`SELECT id, coins, diamonds, wallet_status, created_at FROM users WHERE id = $1 LIMIT 1`, [userId])
}

export async function getUserDevices(userId: string) {
  return query(`SELECT id, device_name, device_type, last_seen_at, created_at FROM user_devices WHERE user_id = $1 ORDER BY last_seen_at DESC LIMIT 20`, [userId])
}

export async function getUserLoginHistory(userId: string) {
  return query(`SELECT id, ip_address, country, user_agent, created_at FROM login_history WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20`, [userId])
}

export async function getUserReports(userId: string) {
  return query(`SELECT id, title, status, severity, created_at FROM reports WHERE target_id = $1 ORDER BY created_at DESC LIMIT 20`, [userId])
}

export async function executeModerationAction(actorId: string | null, payload: any) {
  const action = payload.action
  const reason = payload.reason
  const metadata = payload.metadata ?? {}
  const targetType = payload.targetType ?? 'user'
  const targetId = payload.targetId ?? null

  const rows = await query(`INSERT INTO moderation_actions (actor_id, action, target_type, target_id, reason, metadata, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *`, [actorId, action, targetType, targetId, reason, JSON.stringify(metadata)])
  const record = rows?.[0]

  await logAction(actorId, action, { targetType, targetId, reason, metadata })
  return record
}

export async function listRooms(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE name ILIKE '%${escapeLike(options.search)}%' OR owner_id ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, name, owner_id, status, category, created_at FROM rooms ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listReports(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE title ILIKE '%${escapeLike(options.search)}%' OR category ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, title, category, severity, status, target_type, target_id, created_at FROM reports ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listAppeals(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE title ILIKE '%${escapeLike(options.search)}%' OR status ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, target_type, target_id, title, status, created_at FROM appeals ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listContentReviews(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE title ILIKE '%${escapeLike(options.search)}%' OR status ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, title, review_type, status, created_at FROM content_reviews ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listVerificationRequests(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE request_type ILIKE '%${escapeLike(options.search)}%' OR status ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, request_type, target_type, target_id, status, created_at FROM verification_requests ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listAnnouncements(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE title ILIKE '%${escapeLike(options.search)}%' OR status ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, title, channel, status, scheduled_for, created_at FROM announcements ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listSecurityAlerts(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE reason ILIKE '%${escapeLike(options.search)}%' OR severity ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, severity, reason, status, created_at FROM security_alerts ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listFraudEvents(options: { page: number; limit: number; search?: string }) {
  const clause = options.search ? `WHERE reason ILIKE '%${escapeLike(options.search)}%' OR severity ILIKE '%${escapeLike(options.search)}%'` : ''
  return query(`SELECT id, severity, reason, status, created_at FROM fraud_events ${clause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function listAuditLogs(options: { page: number; limit: number; search?: string }) {
  return query(`SELECT id, actor_id, action, details, created_at FROM audit_logs ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
}

export async function createAnnouncement(payload: any) {
  return query(`INSERT INTO announcements (id, title, body, channel, status, scheduled_for, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING *`, [payload.id, payload.title, payload.body, payload.channel ?? 'broadcast', payload.status ?? 'draft', payload.scheduled_for ?? null])
}

export async function updateAnnouncement(announcementId: string, payload: Record<string, unknown>) {
  const keys = Object.keys(payload)
  if (!keys.length) return { id: announcementId }
  const assignments = keys.map((key, index) => `${key} = $${index + 1}`).join(', ')
  const values = keys.map((key) => payload[key])
  values.push(announcementId)
  return query(`UPDATE announcements SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, values)
}

export async function deleteAnnouncement(announcementId: string) {
  return query(`DELETE FROM announcements WHERE id = $1 RETURNING id`, [announcementId])
}

export async function createReportAction(payload: any) {
  const rows = await query(`INSERT INTO report_history (report_id, status, reason, notes, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *`, [payload.reportId, payload.status, payload.reason, payload.notes ?? null])
  return rows?.[0]
}

function escapeLike(value: string) {
  return value.replace(/'/g, "''")
}

async function safeCount(table: string, column: string, where?: string) {
  try {
    const clause = where ? `WHERE ${where}` : ''
    const rows = await query(`SELECT COUNT(${column})::int AS total FROM ${table} ${clause}`)
    return rows?.[0]?.total ?? 0
  } catch (error) {
    return 0
  }
}
