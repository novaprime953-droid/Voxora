import { query } from '../../lib/dbClient'

export async function getWallet(userId: string) {
  const rows = await query('SELECT * FROM wallets WHERE user_id = $1 LIMIT 1', [userId])
  return rows?.[0] ?? null
}

export async function createWallet(userId: string) {
  const rows = await query(
    'INSERT INTO wallets (user_id, balance_coins, balance_diamonds, created_at) VALUES ($1, 0, 0, NOW()) ON CONFLICT (user_id) DO NOTHING RETURNING *',
    [userId],
  )
  return rows?.[0] ?? null
}

export async function creditWallet(userId: string, coins = 0, diamonds = 0, reason = 'adjustment') {
  const rows = await query(
    `INSERT INTO wallet_transactions (user_id, type, amount_coins, amount_diamonds, reason, created_at)
     VALUES ($1, 'credit', $2, $3, $4, NOW()) RETURNING *`,
    [userId, coins, diamonds, reason],
  )
  return rows?.[0] ?? null
}

export async function debitWallet(userId: string, coins = 0, diamonds = 0, reason = 'adjustment') {
  const rows = await query(
    `INSERT INTO wallet_transactions (user_id, type, amount_coins, amount_diamonds, reason, created_at)
     VALUES ($1, 'debit', $2, $3, $4, NOW()) RETURNING *`,
    [userId, coins, diamonds, reason],
  )
  return rows?.[0] ?? null
}

export async function listTransactions(userId: string) {
  const rows = await query('SELECT * FROM wallet_transactions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId])
  return rows ?? []
}

export default { getWallet, createWallet, creditWallet, debitWallet, listTransactions }
