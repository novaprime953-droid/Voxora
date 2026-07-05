import { query } from '../../lib/dbClient'

export async function getUserProfile(userId: string) {
  const rows = await query('SELECT id, email, display_name, created_at FROM users WHERE id = $1 LIMIT 1', [userId])
  return rows?.length ? rows[0] : null
}

export async function updateUserProfile(userId: string, changes: any) {
  const sets = [] as string[]
  const vals = [] as any[]
  let idx = 1
  for (const k of Object.keys(changes)) {
    sets.push(`${k} = $${idx++}`)
    vals.push(changes[k])
  }
  vals.push(userId)
  const stmt = `UPDATE users SET ${sets.join(', ')} WHERE id = $${idx} RETURNING *`
  const rows = await query(stmt, vals)
  return rows?.length ? rows[0] : null
}

export default { getUserProfile, updateUserProfile }
