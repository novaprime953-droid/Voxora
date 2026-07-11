import { Router } from 'express'
import * as controller from '../modules/owner/owner.controller'

const router = Router()

router.get('/dashboard', controller.getDashboard)
router.get('/realtime', controller.getRealtime)
router.get('/analytics/:scope', controller.getAnalytics)

router.get('/users', controller.listUsers)
router.post('/users', controller.createUser)
router.put('/users/:userId', controller.updateUser)
router.delete('/users/:userId', controller.deleteUser)
router.post('/users/:userId/restore', controller.restoreUser)
router.post('/users/:userId/suspend', controller.suspendUser)
router.post('/users/:userId/unsuspend', controller.unsuspendUser)

router.get('/rooms', controller.listRooms)
router.put('/rooms/:roomId', controller.updateRoom)
router.post('/rooms/:roomId/lock', controller.lockRoom)
router.post('/rooms/:roomId/unlock', controller.unlockRoom)
router.post('/rooms/:roomId/recover', controller.recoverRoom)

router.get('/agencies', controller.listAgencies)
router.post('/agencies', controller.createAgency)

router.get('/hosts', controller.listHosts)
router.post('/hosts/:hostId/approve', controller.approveHost)
router.post('/hosts/:hostId/suspend', controller.suspendHost)

router.get('/finance', controller.getFinance)
router.get('/transactions', controller.listTransactions)
router.get('/vip-plans', controller.getVipPlans)
router.get('/store-catalog', controller.getStoreCatalog)
router.get('/security-events', controller.getSecurityEvents)

router.get('/notifications', controller.listNotifications)
router.post('/notifications', controller.createNotification)

router.get('/audit-logs', controller.getAuditLogs)
router.get('/settings', controller.getSettings)
router.put('/settings', controller.updateSettings)

export default router
