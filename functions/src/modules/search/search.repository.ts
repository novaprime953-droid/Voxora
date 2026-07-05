import { query } from '../../lib/dbClient'

export async function search(queryText: string) {
  const rows = await query(
    `SELECT id, display_name, email FROM users WHERE LOWER(display_name) LIKE $1 OR LOWER(email) LIKE $1 LIMIT 20`,
    [`%${queryText.toLowerCase()}%`],
  )
  return rows ?? []
}

export async function addSearchHistory(userId: string, keyword: string) {
  await query('INSERT INTO search_history (user_id, keyword, created_at) VALUES ($1, $2, NOW())', [userId, keyword])
  return true
}

export async function getTrendingKeywords() {
  const rows = await query('SELECT keyword, COUNT(*) AS count FROM search_history GROUP BY keyword ORDER BY count DESC LIMIT 10')
  return rows ?? []
}

export default { search, addSearchHistory, getTrendingKeywords }
