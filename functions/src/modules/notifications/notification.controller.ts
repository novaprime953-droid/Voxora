import { Request, Response } from 'express'
import * as service from './notification.service'

export async function handleListNotifications(req: Request, res: Response) {
  try {
    const items = await service.listNotifications(req.params.userId)
    res.json({ ok: true, notifications: items })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to list notifications' })
  }
}

export async function handleMarkRead(req: Request, res: Response) {
  try {
    const item = await service.markRead(req.params.notificationId, req.headers['x-user-id'] as string | undefined)
    res.json({ ok: true, notification: item })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to mark notification as read' })
  }
}

export default { handleListNotifications, handleMarkRead }
