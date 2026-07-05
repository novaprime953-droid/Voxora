import { query } from '../../lib/dbClient'
import { getUserById } from '../../lib/supabaseAdmin'

export async function findAuthUserById(userId: string) {
  // Prefer Supabase auth admin for canonical user data
  try {
    const user = await getUserById(userId)
    return user
  } catch (err) {
    // Fallback to local users table
    const rows = await query('SELECT * FROM users WHERE id = $1 LIMIT 1', [userId])
    return rows?.length ? rows[0] : null
  }
}

export async function createLocalUserFromAuth(user: any) {
  const now = new Date().toISOString()
  const stmt = `INSERT INTO users (id, email, display_name, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO UPDATE SET email=EXCLUDED.email RETURNING *`
  const rows = await query(stmt, [user.id, user.email, user.user_metadata?.full_name || user.email, now])
  return rows?.length ? rows[0] : null
}

export default { findAuthUserById, createLocalUserFromAuth }
