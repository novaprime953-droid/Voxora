import * as repo from './user.repository'
import { logAction } from '../../lib/auditLog'

export async function getProfile(userId: string) {
  const profile = await repo.getUserProfile(userId)
  return profile
}

export async function updateProfile(userId: string, changes: any, actorId?: string) {
  // Permission checks should be handled by permission layer; simplified here
  const updated = await repo.updateUserProfile(userId, changes)
  await logAction(actorId || userId, 'update_profile', { userId, changes })
  return updated
}

export default { getProfile, updateProfile }
