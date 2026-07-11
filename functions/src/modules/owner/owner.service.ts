import { randomUUID } from 'crypto'
import { logAction } from '../../lib/auditLog'
import { normalizePagination, validateCreateUserPayload, validateUpdateUserPayload } from './owner.validators'
import * as repo from './owner.repository'
import type { OwnerRequest } from './owner.types'

function assertOwner(req: OwnerRequest) {
  const role = String(req.headers['x-user-role'] || '').toLowerCase()
  const ownerHeader = String(req.headers['x-owner'] || '').toLowerCase()
  if (role !== 'owner' && ownerHeader !== 'true') {
    throw new Error('Owner access required')
  }
}

function getActorId(req: OwnerRequest) {
  const actorId = req.headers['x-user-id']
  return typeof actorId === 'string' && actorId ? actorId : null
}

export async function getDashboard(req: OwnerRequest) {
  assertOwner(req)
  return repo.getDashboardStats()
}

export async function getRealtime(req: OwnerRequest) {
  assertOwner(req)
  return repo.getRealtimeOverview()
}

export async function getAnalytics(req: OwnerRequest, scope: string) {
  assertOwner(req)
  return repo.getAnalyticsSeries(scope)
}

export async function listUsers(req: OwnerRequest) {
  assertOwner(req)
  const pagination = normalizePagination(req.query)
  return repo.listUsers(pagination)
}

export async function createUser(req: OwnerRequest) {
  assertOwner(req)
  const payload = validateCreateUserPayload(req.body)
  const user = await repo.createUser({ id: randomUUID(), ...payload })
  await logAction(getActorId(req), 'owner_create_user', { userId: user.id, payload })
  return user
}

export async function updateUser(req: OwnerRequest, userId: string) {
  assertOwner(req)
  const payload = validateUpdateUserPayload(req.body)
  const user = await repo.updateUser(userId, payload)
  await logAction(getActorId(req), 'owner_update_user', { userId, payload })
  return user
}

export async function deleteUser(req: OwnerRequest, userId: string) {
  assertOwner(req)
  const user = await repo.deleteUser(userId)
  await logAction(getActorId(req), 'owner_delete_user', { userId })
  return user
}

export async function restoreUser(req: OwnerRequest, userId: string) {
  assertOwner(req)
  const user = await repo.restoreUser(userId)
  await logAction(getActorId(req), 'owner_restore_user', { userId })
  return user
}

export async function suspendUser(req: OwnerRequest, userId: string) {
  assertOwner(req)
  const user = await repo.suspendUser(userId)
  await logAction(getActorId(req), 'owner_suspend_user', { userId })
  return user
}

export async function unsuspendUser(req: OwnerRequest, userId: string) {
  assertOwner(req)
  const user = await repo.unsuspendUser(userId)
  await logAction(getActorId(req), 'owner_unsuspend_user', { userId })
  return user
}

export async function listRooms(req: OwnerRequest) {
  assertOwner(req)
  const pagination = normalizePagination(req.query)
  return repo.listRooms(pagination)
}

export async function updateRoom(req: OwnerRequest, roomId: string) {
  assertOwner(req)
  const payload = validateUpdateUserPayload(req.body)
  const room = await repo.updateRoom(roomId, payload)
  await logAction(getActorId(req), 'owner_update_room', { roomId, payload })
  return room
}

export async function lockRoom(req: OwnerRequest, roomId: string) {
  assertOwner(req)
  const room = await repo.lockRoom(roomId)
  await logAction(getActorId(req), 'owner_lock_room', { roomId })
  return room
}

export async function unlockRoom(req: OwnerRequest, roomId: string) {
  assertOwner(req)
  const room = await repo.unlockRoom(roomId)
  await logAction(getActorId(req), 'owner_unlock_room', { roomId })
  return room
}

export async function recoverRoom(req: OwnerRequest, roomId: string) {
  assertOwner(req)
  const room = await repo.recoverRoom(roomId)
  await logAction(getActorId(req), 'owner_recover_room', { roomId })
  return room
}

export async function listAgencies(req: OwnerRequest) {
  assertOwner(req)
  return repo.listAgencies()
}

export async function createAgency(req: OwnerRequest) {
  assertOwner(req)
  const agency = await repo.createAgency(req.body)
  await logAction(getActorId(req), 'owner_create_agency', { agency })
  return agency
}

export async function listHosts(req: OwnerRequest) {
  assertOwner(req)
  return repo.listHosts()
}

export async function approveHost(req: OwnerRequest, hostId: string) {
  assertOwner(req)
  const host = await repo.approveHost(hostId)
  await logAction(getActorId(req), 'owner_approve_host', { hostId })
  return host
}

export async function suspendHost(req: OwnerRequest, hostId: string) {
  assertOwner(req)
  const host = await repo.suspendHost(hostId)
  await logAction(getActorId(req), 'owner_suspend_host', { hostId })
  return host
}

export async function getFinance(req: OwnerRequest) {
  assertOwner(req)
  return repo.getFinanceSummary()
}

export async function listTransactions(req: OwnerRequest) {
  assertOwner(req)
  return repo.listTransactions()
}

export async function getVipPlans(req: OwnerRequest) {
  assertOwner(req)
  return repo.getVipPlans()
}

export async function getStoreCatalog(req: OwnerRequest) {
  assertOwner(req)
  return repo.getStoreCatalog()
}

export async function getSecurityEvents(req: OwnerRequest) {
  assertOwner(req)
  return repo.getSecurityEvents()
}

export async function listNotifications(req: OwnerRequest) {
  assertOwner(req)
  return repo.listNotifications()
}

export async function createNotification(req: OwnerRequest) {
  assertOwner(req)
  const notification = await repo.createBroadcastNotification(req.body)
  await logAction(getActorId(req), 'owner_broadcast_notification', { notification })
  return notification
}

export async function getAuditLogs(req: OwnerRequest) {
  assertOwner(req)
  const pagination = normalizePagination(req.query)
  return repo.getAuditLogs(pagination)
}

export async function getSettings(req: OwnerRequest) {
  assertOwner(req)
  return repo.getSettings()
}

export async function updateSettings(req: OwnerRequest) {
  assertOwner(req)
  const settings = await repo.updateSettings(req.body)
  await logAction(getActorId(req), 'owner_update_settings', { settings })
  return settings
}

export default {
  getDashboard,
  getRealtime,
  getAnalytics,
  listUsers,
  createUser,
  updateUser,
  deleteUser,
  restoreUser,
  suspendUser,
  unsuspendUser,
  listRooms,
  updateRoom,
  lockRoom,
  unlockRoom,
  recoverRoom,
  listAgencies,
  createAgency,
  listHosts,
  approveHost,
  suspendHost,
  getFinance,
  listTransactions,
  getVipPlans,
  getStoreCatalog,
  getSecurityEvents,
  listNotifications,
  createNotification,
  getAuditLogs,
  getSettings,
  updateSettings,
}
