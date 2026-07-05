import { Router } from 'express'
import { handleListNotifications, handleMarkRead } from '../modules/notifications/notification.controller'

const router = Router()

router.get('/:userId', handleListNotifications)
router.patch('/:notificationId/read', handleMarkRead)

export default router
