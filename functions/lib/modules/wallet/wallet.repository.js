"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWallet = getWallet;
exports.createWallet = createWallet;
exports.creditWallet = creditWallet;
exports.debitWallet = debitWallet;
exports.listTransactions = listTransactions;
const dbClient_1 = require("../../lib/dbClient");
async function getWallet(userId) {
    const rows = await (0, dbClient_1.query)('SELECT * FROM wallets WHERE user_id = $1 LIMIT 1', [userId]);
    return rows?.[0] ?? null;
}
async function createWallet(userId) {
    const rows = await (0, dbClient_1.query)('INSERT INTO wallets (user_id, balance_coins, balance_diamonds, created_at) VALUES ($1, 0, 0, NOW()) ON CONFLICT (user_id) DO NOTHING RETURNING *', [userId]);
    return rows?.[0] ?? null;
}
async function creditWallet(userId, coins = 0, diamonds = 0, reason = 'adjustment') {
    const rows = await (0, dbClient_1.query)(`INSERT INTO wallet_transactions (user_id, type, amount_coins, amount_diamonds, reason, created_at)
     VALUES ($1, 'credit', $2, $3, $4, NOW()) RETURNING *`, [userId, coins, diamonds, reason]);
    return rows?.[0] ?? null;
}
async function debitWallet(userId, coins = 0, diamonds = 0, reason = 'adjustment') {
    const rows = await (0, dbClient_1.query)(`INSERT INTO wallet_transactions (user_id, type, amount_coins, amount_diamonds, reason, created_at)
     VALUES ($1, 'debit', $2, $3, $4, NOW()) RETURNING *`, [userId, coins, diamonds, reason]);
    return rows?.[0] ?? null;
}
async function listTransactions(userId) {
    const rows = await (0, dbClient_1.query)('SELECT * FROM wallet_transactions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50', [userId]);
    return rows ?? [];
}
exports.default = { getWallet, createWallet, creditWallet, debitWallet, listTransactions };
//# sourceMappingURL=wallet.repository.js.map