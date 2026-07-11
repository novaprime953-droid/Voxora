"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = createRoom;
exports.getRoomById = getRoomById;
exports.listRooms = listRooms;
exports.joinRoom = joinRoom;
exports.leaveRoom = leaveRoom;
exports.updateRoom = updateRoom;
const dbClient_1 = require("../../lib/dbClient");
async function createRoom(input) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO rooms (id, host_id, title, description, capacity, is_private, password_hash, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, NOW()) RETURNING *`, [input.id, input.hostId, input.title, input.description, input.capacity ?? 8, input.isPrivate ?? false, input.passwordHash ?? null]);
    return rows?.[0] ?? null;
}
async function getRoomById(roomId) {
    const rows = await (0, dbClient_1.query)('SELECT * FROM rooms WHERE id = $1 LIMIT 1', [roomId]);
    return rows?.[0] ?? null;
}
async function listRooms() {
    const rows = await (0, dbClient_1.query)('SELECT * FROM rooms ORDER BY created_at DESC LIMIT 50');
    return rows ?? [];
}
async function joinRoom(roomId, userId, role = 'member') {
    const rows = await (0, dbClient_1.query)(`INSERT INTO room_members (room_id, user_id, role, joined_at) VALUES ($1, $2, $3, NOW())
     ON CONFLICT (room_id, user_id) DO UPDATE SET role = EXCLUDED.role RETURNING *`, [roomId, userId, role]);
    return rows?.[0] ?? null;
}
async function leaveRoom(roomId, userId) {
    await (0, dbClient_1.query)('DELETE FROM room_members WHERE room_id = $1 AND user_id = $2', [roomId, userId]);
    return true;
}
async function updateRoom(roomId, changes) {
    const fields = Object.keys(changes);
    if (!fields.length)
        return null;
    const assignments = fields.map((key, idx) => `${key} = $${idx + 1}`).join(', ');
    const values = fields.map((key) => changes[key]);
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET ${assignments} WHERE id = $${fields.length + 1} RETURNING *`, [...values, roomId]);
    return rows?.[0] ?? null;
}
exports.default = { createRoom, getRoomById, listRooms, joinRoom, leaveRoom, updateRoom };
//# sourceMappingURL=room.repository.js.map