import { query } from './dbClient'

export async function logAction(actorId: string | null, action: string, details: any = {}) {
  const createdAt = new Date().toISOString()
  const stmt = `INSERT INTO audit_logs (actor_id, action, details, created_at) VALUES ($1, $2, $3, $4)`
  await query(stmt, [actorId, action, JSON.stringify(details), createdAt])
}

export default { logAction }
