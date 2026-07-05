import { Router } from 'express'
import { getProfile, updateProfile } from '../modules/users/user.service'

const router = Router()

router.get('/:userId/profile', async (req, res) => {
  try {
    const profile = await getProfile(req.params.userId)
    res.json({ ok: true, profile })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to load profile' })
  }
})

router.put('/:userId/profile', async (req, res) => {
  try {
    const updated = await updateProfile(req.params.userId, req.body, req.headers['x-user-id'] as string | undefined)
    res.json({ ok: true, profile: updated })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to update profile' })
  }
})

export default router
