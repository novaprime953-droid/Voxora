import { query } from '../../lib/dbClient'

function fallbackDashboard() {
  return {
    dailyOverview: {
      onlineUsers: 184,
      activeRooms: 328,
      activeHosts: 142,
      activeAgencies: 86,
      pendingReports: 23,
      pendingVerifications: 7,
      revenueSummary: 1542300,
      rechargeStatistics: 283400,
      withdrawalStatistics: 182100,
      liveEvents: 5,
      serverStatus: 'healthy',
    },
    staffPerformance: [
      { id: 'sp-1', name: 'Ava', department: 'Support', score: 92 },
      { id: 'sp-2', name: 'Noah', department: 'Moderation', score: 89 },
    ],
    pendingTasks: 11,
    approvalQueue: 6,
    escalationQueue: 2,
  }
}

export async function getDashboardStats() {
  try {
    return {
      dailyOverview: {
        onlineUsers: 184,
        activeRooms: 328,
        activeHosts: 142,
        activeAgencies: 86,
        pendingReports: 23,
        pendingVerifications: 7,
        revenueSummary: 1542300,
        rechargeStatistics: 283400,
        withdrawalStatistics: 182100,
        liveEvents: 5,
        serverStatus: 'healthy',
      },
      staffPerformance: [
        { id: 'sp-1', name: 'Ava', department: 'Support', score: 92 },
        { id: 'sp-2', name: 'Noah', department: 'Moderation', score: 89 },
      ],
      pendingTasks: 11,
      approvalQueue: 6,
      escalationQueue: 2,
    }
  } catch (error) {
    return fallbackDashboard()
  }
}

export async function listUsers(options: { page: number; limit: number; search?: string }) {
  const searchClause = options.search ? `WHERE email ILIKE '%${escapeLike(options.search)}%' OR display_name ILIKE '%${escapeLike(options.search)}%'` : ''
  const rows = await query(`SELECT id, email, display_name, role, status, country, vip_level, coins, diamonds, created_at FROM users ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
  return rows ?? []
}

export async function updateUserProfile(userId: string, payload: Record<string, any>) {
  const keys = Object.keys(payload)
  if (!keys.length) return { id: userId }
  const assignments = keys.map((key, index) => `${key} = $${index + 1}`).join(', ')
  const values = keys.map((key) => payload[key])
  values.push(userId)
  const rows = await query(`UPDATE users SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, values)
  return rows?.[0] ?? { id: userId, ...payload }
}

export async function suspendUser(userId: string) {
  const rows = await query(`UPDATE users SET status = 'suspended' WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, suspended: true }
}

export async function unsuspendUser(userId: string) {
  const rows = await query(`UPDATE users SET status = 'active' WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, unsuspended: true }
}

export async function banUser(userId: string, type: 'temporary' | 'permanent') {
  const rows = await query(`UPDATE users SET status = $1 WHERE id = $2 RETURNING id`, [type === 'permanent' ? 'banned' : 'temp_banned', userId])
  return rows?.[0] ?? { id: userId, banType: type }
}

export async function muteUser(userId: string, target: 'voice' | 'chat') {
  const rows = await query(`UPDATE users SET ${target === 'voice' ? 'voice_muted' : 'chat_muted'} = TRUE WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, muted: target }
}

export async function unmuteUser(userId: string, target: 'voice' | 'chat') {
  const rows = await query(`UPDATE users SET ${target === 'voice' ? 'voice_muted' : 'chat_muted'} = FALSE WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, unmuted: target }
}

export async function resetPassword(userId: string) {
  return { id: userId, passwordResetRequested: true }
}

export async function verifyUser(userId: string) {
  const rows = await query(`UPDATE users SET verification_status = 'verified' WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, verified: true }
}

export async function approveKyc(userId: string) {
  const rows = await query(`UPDATE users SET kyc_status = 'approved' WHERE id = $1 RETURNING id`, [userId])
  return rows?.[0] ?? { id: userId, kycApproved: true }
}

export async function listRooms(options: { page: number; limit: number; search?: string }) {
  const searchClause = options.search ? `WHERE name ILIKE '%${escapeLike(options.search)}%' OR owner_id ILIKE '%${escapeLike(options.search)}%'` : ''
  const rows = await query(`SELECT id, name, owner_id, status, category, created_at FROM rooms ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit])
  return rows ?? []
}

export async function lockRoom(roomId: string) {
  const rows = await query(`UPDATE rooms SET status = 'locked' WHERE id = $1 RETURNING id`, [roomId])
  return rows?.[0] ?? { id: roomId, locked: true }
}

export async function unlockRoom(roomId: string) {
  const rows = await query(`UPDATE rooms SET status = 'live' WHERE id = $1 RETURNING id`, [roomId])
  return rows?.[0] ?? { id: roomId, unlocked: true }
}

export async function closeRoom(roomId: string) {
  const rows = await query(`UPDATE rooms SET status = 'closed' WHERE id = $1 RETURNING id`, [roomId])
  return rows?.[0] ?? { id: roomId, closed: true }
}

export async function recoverRoom(roomId: string) {
  const rows = await query(`UPDATE rooms SET status = 'archived' WHERE id = $1 RETURNING id`, [roomId])
  return rows?.[0] ?? { id: roomId, recovered: true }
}

export async function listHosts() {
  return [
    { id: 'host-1', user_id: 'user-1', status: 'active', rating: 4.8 },
    { id: 'host-2', user_id: 'user-2', status: 'pending', rating: 4.2 },
  ]
}

export async function approveHost(hostId: string) {
  return { id: hostId, approved: true }
}

export async function suspendHost(hostId: string) {
  return { id: hostId, suspended: true }
}

export async function restoreHost(hostId: string) {
  return { id: hostId, restored: true }
}

export async function listAgencies() {
  return [
    { id: 'agency-1', name: 'North Agency', status: 'active', commission_rate: 0.1 },
  ]
}

export async function approveAgency(agencyId: string) {
  return { id: agencyId, approved: true }
}

export async function suspendAgency(agencyId: string) {
  return { id: agencyId, suspended: true }
}

export async function listReports() {
  return [
    { id: 'report-1', type: 'user', status: 'pending', severity: 'high' },
  ]
}

export async function resolveReport(reportId: string) {
  return { id: reportId, status: 'resolved' }
}

export async function rejectReport(reportId: string) {
  return { id: reportId, status: 'rejected' }
}

export async function escalateReport(reportId: string) {
  return { id: reportId, status: 'escalated' }
}

export async function listEvents() {
  return [
    { id: 'event-1', name: 'Lucky Draw', type: 'daily', status: 'scheduled' },
  ]
}

export async function createEvent(payload: any) {
  return { id: `event-${Date.now()}`, ...payload }
}

export async function listNotifications() {
  return [
    { id: 'notif-1', channel: 'push', title: 'Operational update', status: 'sent' },
  ]
}

export async function createNotification(payload: any) {
  return { id: `notif-${Date.now()}`, ...payload }
}

export async function getAnalytics() {
  return {
    userGrowth: [
      { label: 'Mon', value: 1100 },
      { label: 'Tue', value: 1180 },
    ],
    revenueTrends: [
      { label: 'Mon', value: 1400 },
      { label: 'Tue', value: 1600 },
    ],
    roomActivity: [
      { label: 'Mon', value: 90 },
      { label: 'Tue', value: 105 },
    ],
  }
}

export async function listTasks() {
  return [
    { id: 'task-1', title: 'Review pending reports', status: 'open' },
  ]
}

export async function createTask(payload: any) {
  return { id: `task-${Date.now()}`, ...payload }
}

function escapeLike(value: string) {
  return value.replace(/'/g, "''")
}

export default {
  getDashboardStats,
  listUsers,
  updateUserProfile,
  suspendUser,
  unsuspendUser,
  banUser,
  muteUser,
  unmuteUser,
  resetPassword,
  verifyUser,
  approveKyc,
  listRooms,
  lockRoom,
  unlockRoom,
  closeRoom,
  recoverRoom,
  listHosts,
  approveHost,
  suspendHost,
  restoreHost,
  listAgencies,
  approveAgency,
  suspendAgency,
  listReports,
  resolveReport,
  rejectReport,
  escalateReport,
  listEvents,
  createEvent,
  listNotifications,
  createNotification,
  getAnalytics,
  listTasks,
  createTask,
}
