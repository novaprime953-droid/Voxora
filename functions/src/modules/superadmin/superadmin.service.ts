import { randomUUID } from 'crypto'
import { logAction } from '../../lib/auditLog'
import { normalizePagination, validateModerationActionPayload, validateReportActionPayload } from './superadmin.validators'
import * as repo from './superadmin.repository'
import type { SuperAdminRequest } from './superadmin.types'

function assertSuperAdmin(req: SuperAdminRequest) {
  const role = String(req.headers['x-user-role'] || '').toLowerCase()
  const superAdminHeader = String(req.headers['x-super-admin'] || '').toLowerCase()
  const ownerHeader = String(req.headers['x-owner'] || '').toLowerCase()
  const managerHeader = String(req.headers['x-manager'] || '').toLowerCase()

  const allowed = role === 'super_admin' || role === 'owner' || role === 'manager' || role === 'general_manager' || superAdminHeader === 'true' || ownerHeader === 'true' || managerHeader === 'true'
  if (!allowed) {
    throw new Error('Super Admin access required')
  }

  const restricted = ['owner', 'developer', 'system_admin', 'infra_admin']
  if (restricted.includes(role)) {
    throw new Error('Insufficient privilege for this operation')
  }
}

function getActorId(req: SuperAdminRequest) {
  const actorId = req.headers['x-user-id']
  return typeof actorId === 'string' && actorId ? actorId : null
}

export async function getDashboard(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.getDashboardStats()
}

export async function listUsers(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listUsers(normalizePagination(req.query as Record<string, unknown>))
}

export async function getUserProfile(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserProfile(userId)
}

export async function getUserActivity(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserActivity(userId)
}

export async function getUserWallet(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserWallet(userId)
}

export async function getUserDevices(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserDevices(userId)
}

export async function getUserLoginHistory(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserLoginHistory(userId)
}

export async function getUserReports(req: SuperAdminRequest, userId: string) {
  assertSuperAdmin(req)
  return repo.getUserReports(userId)
}

export async function applyModerationAction(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  const payload = validateModerationActionPayload(req.body)
  const record = await repo.executeModerationAction(getActorId(req), payload)
  await logAction(getActorId(req), payload.action, { targetType: payload.targetType, targetId: payload.targetId, reason: payload.reason, metadata: payload.metadata })
  return record
}

export async function listRooms(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listRooms(normalizePagination(req.query as Record<string, unknown>))
}

export async function listReports(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listReports(normalizePagination(req.query as Record<string, unknown>))
}

export async function handleReportAction(req: SuperAdminRequest, reportId: string) {
  assertSuperAdmin(req)
  const payload = validateReportActionPayload(req.body)
  const record = await repo.createReportAction({ reportId, ...payload })
  await logAction(getActorId(req), 'report_action', { reportId, payload })
  return record
}

export async function listAppeals(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listAppeals(normalizePagination(req.query as Record<string, unknown>))
}

export async function listContentReviews(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listContentReviews(normalizePagination(req.query as Record<string, unknown>))
}

export async function listVerificationRequests(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listVerificationRequests(normalizePagination(req.query as Record<string, unknown>))
}

export async function listAnnouncements(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listAnnouncements(normalizePagination(req.query as Record<string, unknown>))
}

export async function createAnnouncement(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  const payload = { id: randomUUID(), ...req.body }
  const item = await repo.createAnnouncement(payload)
  await logAction(getActorId(req), 'create_announcement', { payload })
  return item
}

export async function updateAnnouncement(req: SuperAdminRequest, announcementId: string) {
  assertSuperAdmin(req)
  const item = await repo.updateAnnouncement(announcementId, req.body)
  await logAction(getActorId(req), 'update_announcement', { announcementId, payload: req.body })
  return item
}

export async function deleteAnnouncement(req: SuperAdminRequest, announcementId: string) {
  assertSuperAdmin(req)
  const item = await repo.deleteAnnouncement(announcementId)
  await logAction(getActorId(req), 'delete_announcement', { announcementId })
  return item
}

export async function listSecurityAlerts(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listSecurityAlerts(normalizePagination(req.query as Record<string, unknown>))
}

export async function listFraudEvents(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listFraudEvents(normalizePagination(req.query as Record<string, unknown>))
}

export async function listAuditLogs(req: SuperAdminRequest) {
  assertSuperAdmin(req)
  return repo.listAuditLogs(normalizePagination(req.query as Record<string, unknown>))
}

export default {
  getDashboard,
  listUsers,
  getUserProfile,
  getUserActivity,
  getUserWallet,
  getUserDevices,
  getUserLoginHistory,
  getUserReports,
  applyModerationAction,
  listRooms,
  listReports,
  handleReportAction,
  listAppeals,
  listContentReviews,
  listVerificationRequests,
  listAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  listSecurityAlerts,
  listFraudEvents,
  listAuditLogs,
}
