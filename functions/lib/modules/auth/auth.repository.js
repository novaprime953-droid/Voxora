"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findAuthUserById = findAuthUserById;
exports.createLocalUserFromAuth = createLocalUserFromAuth;
const dbClient_1 = require("../../lib/dbClient");
const supabaseAdmin_1 = require("../../lib/supabaseAdmin");
async function findAuthUserById(userId) {
    // Prefer Supabase auth admin for canonical user data
    try {
        const user = await (0, supabaseAdmin_1.getUserById)(userId);
        return user;
    }
    catch (err) {
        // Fallback to local users table
        const rows = await (0, dbClient_1.query)('SELECT * FROM users WHERE id = $1 LIMIT 1', [userId]);
        return rows?.length ? rows[0] : null;
    }
}
async function createLocalUserFromAuth(user) {
    const now = new Date().toISOString();
    const stmt = `INSERT INTO users (id, email, display_name, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO UPDATE SET email=EXCLUDED.email RETURNING *`;
    const rows = await (0, dbClient_1.query)(stmt, [user.id, user.email, user.user_metadata?.full_name || user.email, now]);
    return rows?.length ? rows[0] : null;
}
exports.default = { findAuthUserById, createLocalUserFromAuth };
//# sourceMappingURL=auth.repository.js.map