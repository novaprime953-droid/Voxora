import * as repo from './wallet.repository'
import { logAction } from '../../lib/auditLog'
import { sendInAppNotification } from '../../lib/notificationService'

export async function getWallet(userId: string) {
  return (await repo.getWallet(userId)) || (await repo.createWallet(userId))
}

export async function creditWallet(userId: string, coins = 0, diamonds = 0, reason = 'adjustment') {
  const tx = await repo.creditWallet(userId, coins, diamonds, reason)
  await logAction(userId, 'wallet_credit', { coins, diamonds, reason })
  await sendInAppNotification(userId, 'wallet_credit', { coins, diamonds, reason })
  return tx
}

export async function debitWallet(userId: string, coins = 0, diamonds = 0, reason = 'adjustment') {
  const tx = await repo.debitWallet(userId, coins, diamonds, reason)
  await logAction(userId, 'wallet_debit', { coins, diamonds, reason })
  await sendInAppNotification(userId, 'wallet_debit', { coins, diamonds, reason })
  return tx
}

export async function listTransactions(userId: string) {
  return repo.listTransactions(userId)
}

export default { getWallet, creditWallet, debitWallet, listTransactions }
