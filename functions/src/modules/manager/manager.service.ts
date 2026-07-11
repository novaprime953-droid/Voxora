import { logAction } from '../../lib/auditLog'
import { normalizePagination, validateManagerActionPayload } from './manager.validators'
import * as repo from './manager.repository'
import type { ManagerRequest } from './manager.types'

function assertManager(req: ManagerRequest) {
  const role = String(req.headers['x-user-role'] || '').toLowerCase()
  const managerHeader = String(req.headers['x-manager'] || '').toLowerCase()
  if (role !== 'manager' && role !== 'general_manager' && role !== 'owner' && managerHeader !== 'true') {
    throw new Error('General Manager access required')
  }
}

function getActorId(req: ManagerRequest) {
  const actorId = req.headers['x-user-id']
  return typeof actorId === 'string' && actorId ? actorId : null
}

export async function getDashboard(req: ManagerRequest) {
  assertManager(req)
  return repo.getDashboardStats()
}

export async function listUsers(req: ManagerRequest) {
  assertManager(req)
  return repo.listUsers(normalizePagination(req.query))
}

export async function updateUserProfile(req: ManagerRequest, userId: string) {
  assertManager(req)
  const payload = validateManagerActionPayload(req.body)
  const user = await repo.updateUserProfile(userId, payload)
  await logAction(getActorId(req), 'manager_update_user_profile', { userId, payload })
  return user
}

export async function suspendUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const user = await repo.suspendUser(userId)
  await logAction(getActorId(req), 'manager_suspend_user', { userId })
  return user
}

export async function unsuspendUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const user = await repo.unsuspendUser(userId)
  await logAction(getActorId(req), 'manager_unsuspend_user', { userId })
  return user
}

export async function banUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const payload = validateManagerActionPayload(req.body)
  const user = await repo.banUser(userId, req.body?.type ?? 'temporary')
  await logAction(getActorId(req), 'manager_ban_user', { userId, payload })
  return user
}

export async function muteUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const target = req.body?.target ?? 'voice'
  const user = await repo.muteUser(userId, target)
  await logAction(getActorId(req), 'manager_mute_user', { userId, target })
  return user
}

export async function unmuteUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const target = req.body?.target ?? 'voice'
  const user = await repo.unmuteUser(userId, target)
  await logAction(getActorId(req), 'manager_unmute_user', { userId, target })
  return user
}

export async function resetPassword(req: ManagerRequest, userId: string) {
  assertManager(req)
  const user = await repo.resetPassword(userId)
  await logAction(getActorId(req), 'manager_reset_password', { userId })
  return user
}

export async function verifyUser(req: ManagerRequest, userId: string) {
  assertManager(req)
  const user = await repo.verifyUser(userId)
  await logAction(getActorId(req), 'manager_verify_user', { userId })
  return user
}

export async function approveKyc(req: ManagerRequest, userId: string) {
  assertManager(req)
  const user = await repo.approveKyc(userId)
  await logAction(getActorId(req), 'manager_approve_kyc', { userId })
  return user
}

export async function listRooms(req: ManagerRequest) {
  assertManager(req)
  return repo.listRooms(normalizePagination(req.query))
}

export async function lockRoom(req: ManagerRequest, roomId: string) {
  assertManager(req)
  const room = await repo.lockRoom(roomId)
  await logAction(getActorId(req), 'manager_lock_room', { roomId })
  return room
}

export async function unlockRoom(req: ManagerRequest, roomId: string) {
  assertManager(req)
  const room = await repo.unlockRoom(roomId)
  await logAction(getActorId(req), 'manager_unlock_room', { roomId })
  return room
}

export async function closeRoom(req: ManagerRequest, roomId: string) {
  assertManager(req)
  const room = await repo.closeRoom(roomId)
  await logAction(getActorId(req), 'manager_close_room', { roomId })
  return room
}

export async function recoverRoom(req: ManagerRequest, roomId: string) {
  assertManager(req)
  const room = await repo.recoverRoom(roomId)
  await logAction(getActorId(req), 'manager_recover_room', { roomId })
  return room
}

export async function listHosts(req: ManagerRequest) {
  assertManager(req)
  return repo.listHosts()
}

export async function approveHost(req: ManagerRequest, hostId: string) {
  assertManager(req)
  const host = await repo.approveHost(hostId)
  await logAction(getActorId(req), 'manager_approve_host', { hostId })
  return host
}

export async function suspendHost(req: ManagerRequest, hostId: string) {
  assertManager(req)
  const host = await repo.suspendHost(hostId)
  await logAction(getActorId(req), 'manager_suspend_host', { hostId })
  return host
}

export async function restoreHost(req: ManagerRequest, hostId: string) {
  assertManager(req)
  const host = await repo.restoreHost(hostId)
  await logAction(getActorId(req), 'manager_restore_host', { hostId })
  return host
}

export async function listAgencies(req: ManagerRequest) {
  assertManager(req)
  return repo.listAgencies()
}

export async function approveAgency(req: ManagerRequest, agencyId: string) {
  assertManager(req)
  const agency = await repo.approveAgency(agencyId)
  await logAction(getActorId(req), 'manager_approve_agency', { agencyId })
  return agency
}

export async function suspendAgency(req: ManagerRequest, agencyId: string) {
  assertManager(req)
  const agency = await repo.suspendAgency(agencyId)
  await logAction(getActorId(req), 'manager_suspend_agency', { agencyId })
  return agency
}

export async function listReports(req: ManagerRequest) {
  assertManager(req)
  return repo.listReports()
}

export async function resolveReport(req: ManagerRequest, reportId: string) {
  assertManager(req)
  const report = await repo.resolveReport(reportId)
  await logAction(getActorId(req), 'manager_resolve_report', { reportId })
  return report
}

export async function rejectReport(req: ManagerRequest, reportId: string) {
  assertManager(req)
  const report = await repo.rejectReport(reportId)
  await logAction(getActorId(req), 'manager_reject_report', { reportId })
  return report
}

export async function escalateReport(req: ManagerRequest, reportId: string) {
  assertManager(req)
  const report = await repo.escalateReport(reportId)
  await logAction(getActorId(req), 'manager_escalate_report', { reportId })
  return report
}

export async function listEvents(req: ManagerRequest) {
  assertManager(req)
  return repo.listEvents()
}

export async function createEvent(req: ManagerRequest) {
  assertManager(req)
  const event = await repo.createEvent(req.body)
  await logAction(getActorId(req), 'manager_create_event', { event })
  return event
}

export async function listNotifications(req: ManagerRequest) {
  assertManager(req)
  return repo.listNotifications()
}

export async function createNotification(req: ManagerRequest) {
  assertManager(req)
  const notification = await repo.createNotification(req.body)
  await logAction(getActorId(req), 'manager_broadcast_notification', { notification })
  return notification
}

export async function getAnalytics(req: ManagerRequest) {
  assertManager(req)
  return repo.getAnalytics()
}

export async function listTasks(req: ManagerRequest) {
  assertManager(req)
  return repo.listTasks()
}

export async function createTask(req: ManagerRequest) {
  assertManager(req)
  const task = await repo.createTask(req.body)
  await logAction(getActorId(req), 'manager_create_task', { task })
  return task
}

export default {
  getDashboard,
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
