import * as repo from './auth.repository'
import { logAction } from '../../lib/auditLog'
import { sendInAppNotification } from '../../lib/notificationService'

export async function syncUserFromAuth(userId: string) {
  const authUser = await repo.findAuthUserById(userId)
  if (!authUser) throw new Error('User not found in auth')
  const local = await repo.createLocalUserFromAuth(authUser)
  await logAction(userId, 'sync_user_from_auth', { userId })
  await sendInAppNotification(userId, 'welcome', { message: 'Your profile was synced' })
  return local
}

export default { syncUserFromAuth }
