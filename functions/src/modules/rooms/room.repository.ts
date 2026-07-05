import { query } from '../../lib/dbClient'

export async function createRoom(input: any) {
  const rows = await query(
    `INSERT INTO rooms (id, host_id, title, description, capacity, is_private, password_hash, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, NOW()) RETURNING *`,
    [input.id, input.hostId, input.title, input.description, input.capacity ?? 8, input.isPrivate ?? false, input.passwordHash ?? null],
  )
  return rows?.[0] ?? null
}

export async function getRoomById(roomId: string) {
  const rows = await query('SELECT * FROM rooms WHERE id = $1 LIMIT 1', [roomId])
  return rows?.[0] ?? null
}

export async function listRooms() {
  const rows = await query('SELECT * FROM rooms ORDER BY created_at DESC LIMIT 50')
  return rows ?? []
}

export async function joinRoom(roomId: string, userId: string, role = 'member') {
  const rows = await query(
    `INSERT INTO room_members (room_id, user_id, role, joined_at) VALUES ($1, $2, $3, NOW())
     ON CONFLICT (room_id, user_id) DO UPDATE SET role = EXCLUDED.role RETURNING *`,
    [roomId, userId, role],
  )
  return rows?.[0] ?? null
}

export async function leaveRoom(roomId: string, userId: string) {
  await query('DELETE FROM room_members WHERE room_id = $1 AND user_id = $2', [roomId, userId])
  return true
}

export async function updateRoom(roomId: string, changes: any) {
  const fields = Object.keys(changes)
  if (!fields.length) return null
  const assignments = fields.map((key, idx) => `${key} = $${idx + 1}`).join(', ')
  const values = fields.map((key) => changes[key])
  const rows = await query(`UPDATE rooms SET ${assignments} WHERE id = $${fields.length + 1} RETURNING *`, [...values, roomId])
  return rows?.[0] ?? null
}

export default { createRoom, getRoomById, listRooms, joinRoom, leaveRoom, updateRoom }
