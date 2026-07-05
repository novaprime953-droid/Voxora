"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoomRecord = createRoomRecord;
exports.createSeatRequest = createSeatRequest;
exports.approveSeatRequest = approveSeatRequest;
exports.createRoomMessage = createRoomMessage;
exports.createRoomEvent = createRoomEvent;
exports.logRoomAction = logRoomAction;
const dbClient_1 = require("../../lib/dbClient");
const DEFAULT_CAPACITY = 8;
async function createRoomRecord(input) {
    const roomId = input.id || `room_${Date.now()}`;
    const rows = await (0, dbClient_1.query)(`INSERT INTO rooms (id, host_id, title, description, room_type, capacity, is_private, password_protected, password_hash, status, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW()) RETURNING *`, [
        roomId,
        input.hostId,
        input.title,
        input.description ?? '',
        input.roomType ?? 'public',
        input.capacity ?? DEFAULT_CAPACITY,
        input.isPrivate ?? false,
        input.passwordProtected ?? false,
        input.passwordHash ?? null,
        input.status ?? 'live',
    ]);
    return rows?.[0] ?? null;
}
async function createSeatRequest(roomId, userId, seatId) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO seat_requests (room_id, user_id, seat_id, status, created_at)
     VALUES ($1, $2, $3, 'pending', NOW())
     ON CONFLICT (room_id, user_id, seat_id) DO NOTHING RETURNING *`, [roomId, userId, seatId]);
    return rows?.[0] ?? null;
}
async function approveSeatRequest(requestId) {
    const rows = await (0, dbClient_1.query)(`UPDATE seat_requests SET status = 'approved', updated_at = NOW() WHERE id = $1 RETURNING *`, [requestId]);
    return rows?.[0] ?? null;
}
async function createRoomMessage(roomId, userId, content) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO room_messages (room_id, user_id, content, created_at)
     VALUES ($1, $2, $3, NOW()) RETURNING *`, [roomId, userId, content]);
    return rows?.[0] ?? null;
}
async function createRoomEvent(roomId, eventType, payload) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO room_events (room_id, event_type, payload, created_at)
     VALUES ($1, $2, $3, NOW()) RETURNING *`, [roomId, eventType, JSON.stringify(payload)]);
    return rows?.[0] ?? null;
}
async function logRoomAction(roomId, actorId, action, details) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO room_logs (room_id, actor_id, action, details, created_at)
     VALUES ($1, $2, $3, $4, NOW()) RETURNING *`, [roomId, actorId, action, JSON.stringify(details)]);
    return rows?.[0] ?? null;
}
exports.default = {
    createRoomRecord,
    createSeatRequest,
    approveSeatRequest,
    createRoomMessage,
    createRoomEvent,
    logRoomAction,
};
//# sourceMappingURL=room.engine.js.map