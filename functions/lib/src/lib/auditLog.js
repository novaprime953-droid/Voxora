"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logAction = logAction;
const dbClient_1 = require("./dbClient");
async function logAction(actorId, action, details = {}) {
    const createdAt = new Date().toISOString();
    const stmt = `INSERT INTO audit_logs (actor_id, action, details, created_at) VALUES ($1, $2, $3, $4)`;
    await (0, dbClient_1.query)(stmt, [actorId, action, JSON.stringify(details), createdAt]);
}
exports.default = { logAction };
//# sourceMappingURL=auditLog.js.map