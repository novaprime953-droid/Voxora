import { Router } from 'express'
import * as controller from '../modules/manager/manager.controller'

const router = Router()

router.get('/dashboard', controller.getDashboard)
router.get('/users', controller.listUsers)
router.put('/users/:userId/profile', controller.updateUserProfile)
router.post('/users/:userId/suspend', controller.suspendUser)
router.post('/users/:userId/unsuspend', controller.unsuspendUser)
router.post('/users/:userId/ban', controller.banUser)
router.post('/users/:userId/mute', controller.muteUser)
router.post('/users/:userId/unmute', controller.unmuteUser)
router.post('/users/:userId/reset-password', controller.resetPassword)
router.post('/users/:userId/verify', controller.verifyUser)
router.post('/users/:userId/kyc/approve', controller.approveKyc)

router.get('/rooms', controller.listRooms)
router.post('/rooms/:roomId/lock', controller.lockRoom)
router.post('/rooms/:roomId/unlock', controller.unlockRoom)
router.post('/rooms/:roomId/close', controller.closeRoom)
router.post('/rooms/:roomId/recover', controller.recoverRoom)

router.get('/hosts', controller.listHosts)
router.post('/hosts/:hostId/approve', controller.approveHost)
router.post('/hosts/:hostId/suspend', controller.suspendHost)
router.post('/hosts/:hostId/restore', controller.restoreHost)

router.get('/agencies', controller.listAgencies)
router.post('/agencies/:agencyId/approve', controller.approveAgency)
router.post('/agencies/:agencyId/suspend', controller.suspendAgency)

router.get('/reports', controller.listReports)
router.post('/reports/:reportId/resolve', controller.resolveReport)
router.post('/reports/:reportId/reject', controller.rejectReport)
router.post('/reports/:reportId/escalate', controller.escalateReport)

router.get('/events', controller.listEvents)
router.post('/events', controller.createEvent)

router.get('/notifications', controller.listNotifications)
router.post('/notifications', controller.createNotification)

router.get('/analytics', controller.getAnalytics)
router.get('/tasks', controller.listTasks)
router.post('/tasks', controller.createTask)

export default router
