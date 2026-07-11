import { Router } from 'express'
import * as controller from '../modules/superadmin/superadmin.controller'

const router = Router()

router.get('/dashboard', controller.getDashboard)
router.get('/users', controller.listUsers)
router.get('/users/:userId/profile', controller.getUserProfile)
router.get('/users/:userId/activity', controller.getUserActivity)
router.get('/users/:userId/wallet', controller.getUserWallet)
router.get('/users/:userId/devices', controller.getUserDevices)
router.get('/users/:userId/login-history', controller.getUserLoginHistory)
router.get('/users/:userId/reports', controller.getUserReports)
router.post('/moderation/actions', controller.applyModerationAction)

router.get('/rooms', controller.listRooms)
router.get('/reports', controller.listReports)
router.post('/reports/:reportId/actions', controller.handleReportAction)

router.get('/appeals', controller.listAppeals)
router.get('/content-reviews', controller.listContentReviews)
router.get('/verification-requests', controller.listVerificationRequests)

router.get('/announcements', controller.listAnnouncements)
router.post('/announcements', controller.createAnnouncement)
router.put('/announcements/:announcementId', controller.updateAnnouncement)
router.delete('/announcements/:announcementId', controller.deleteAnnouncement)

router.get('/security-alerts', controller.listSecurityAlerts)
router.get('/fraud-events', controller.listFraudEvents)
router.get('/audit-logs', controller.listAuditLogs)

export default router
