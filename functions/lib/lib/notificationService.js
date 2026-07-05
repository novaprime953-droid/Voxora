"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendInAppNotification = sendInAppNotification;
exports.sendPushNotification = sendPushNotification;
const dbClient_1 = require("./dbClient");
async function sendInAppNotification(toUserId, type, payload) {
    const createdAt = new Date().toISOString();
    const stmt = `INSERT INTO notifications (user_id, type, payload, read, created_at) VALUES ($1, $2, $3, false, $4)`;
    await (0, dbClient_1.query)(stmt, [toUserId, type, JSON.stringify(payload), createdAt]);
}
async function sendPushNotification(toUserId, title, body, data = {}) {
    // Push provider integration should be added here (FCM, APNs, etc.)
    // For now, create a notification row and rely on worker to send pushes.
    await sendInAppNotification(toUserId, 'push', { title, body, data });
}
exports.default = { sendInAppNotification, sendPushNotification };
//# sourceMappingURL=notificationService.js.map