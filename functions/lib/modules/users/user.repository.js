"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserProfile = getUserProfile;
exports.updateUserProfile = updateUserProfile;
const dbClient_1 = require("../../lib/dbClient");
async function getUserProfile(userId) {
    const rows = await (0, dbClient_1.query)('SELECT id, email, display_name, created_at FROM users WHERE id = $1 LIMIT 1', [userId]);
    return rows?.length ? rows[0] : null;
}
async function updateUserProfile(userId, changes) {
    const sets = [];
    const vals = [];
    let idx = 1;
    for (const k of Object.keys(changes)) {
        sets.push(`${k} = $${idx++}`);
        vals.push(changes[k]);
    }
    vals.push(userId);
    const stmt = `UPDATE users SET ${sets.join(', ')} WHERE id = $${idx} RETURNING *`;
    const rows = await (0, dbClient_1.query)(stmt, vals);
    return rows?.length ? rows[0] : null;
}
exports.default = { getUserProfile, updateUserProfile };
//# sourceMappingURL=user.repository.js.map