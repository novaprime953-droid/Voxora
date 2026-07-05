import { Request, Response } from 'express'
import * as service from './auth.service'

export async function handleSyncUser(req: Request, res: Response) {
  try {
    const { userId } = req.body
    if (!userId) return res.status(400).json({ error: 'userId required' })
    const result = await service.syncUserFromAuth(userId)
    return res.json({ ok: true, user: result })
  } catch (err: any) {
    console.error('handleSyncUser error', err)
    return res.status(500).json({ error: err.message })
  }
}

export default { handleSyncUser }
