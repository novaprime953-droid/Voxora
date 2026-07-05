"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.search = search;
exports.addSearchHistory = addSearchHistory;
exports.getTrendingKeywords = getTrendingKeywords;
const dbClient_1 = require("../../lib/dbClient");
async function search(queryText) {
    const rows = await (0, dbClient_1.query)(`SELECT id, display_name, email FROM users WHERE LOWER(display_name) LIKE $1 OR LOWER(email) LIKE $1 LIMIT 20`, [`%${queryText.toLowerCase()}%`]);
    return rows ?? [];
}
async function addSearchHistory(userId, keyword) {
    await (0, dbClient_1.query)('INSERT INTO search_history (user_id, keyword, created_at) VALUES ($1, $2, NOW())', [userId, keyword]);
    return true;
}
async function getTrendingKeywords() {
    const rows = await (0, dbClient_1.query)('SELECT keyword, COUNT(*) AS count FROM search_history GROUP BY keyword ORDER BY count DESC LIMIT 10');
    return rows ?? [];
}
exports.default = { search, addSearchHistory, getTrendingKeywords };
//# sourceMappingURL=search.repository.js.map