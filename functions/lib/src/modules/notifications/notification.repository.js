"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotifications = listNotifications;
exports.markRead = markRead;
exports.createNotification = createNotification;
const dbClient_1 = require("../../lib/dbClient");
async function listNotifications(userId) {
    const rows = await (0, dbClient_1.query)('SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId]);
    return rows ?? [];
}
async function markRead(notificationId) {
    const rows = await (0, dbClient_1.query)('UPDATE notifications SET read = true WHERE id = $1 RETURNING *', [notificationId]);
    return rows?.[0] ?? null;
}
async function createNotification(userId, type, payload) {
    const rows = await (0, dbClient_1.query)('INSERT INTO notifications (user_id, type, payload, read, created_at) VALUES ($1, $2, $3, false, NOW()) RETURNING *', [userId, type, JSON.stringify(payload)]);
    return rows?.[0] ?? null;
}
exports.default = { listNotifications, markRead, createNotification };
//# sourceMappingURL=notification.repository.js.map