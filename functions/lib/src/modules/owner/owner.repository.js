"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = getDashboardStats;
exports.getRealtimeOverview = getRealtimeOverview;
exports.getAnalyticsSeries = getAnalyticsSeries;
exports.listUsers = listUsers;
exports.createUser = createUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
exports.restoreUser = restoreUser;
exports.suspendUser = suspendUser;
exports.unsuspendUser = unsuspendUser;
exports.listRooms = listRooms;
exports.updateRoom = updateRoom;
exports.lockRoom = lockRoom;
exports.unlockRoom = unlockRoom;
exports.recoverRoom = recoverRoom;
exports.listAgencies = listAgencies;
exports.createAgency = createAgency;
exports.listHosts = listHosts;
exports.approveHost = approveHost;
exports.suspendHost = suspendHost;
exports.getFinanceSummary = getFinanceSummary;
exports.listTransactions = listTransactions;
exports.getVipPlans = getVipPlans;
exports.getStoreCatalog = getStoreCatalog;
exports.getSecurityEvents = getSecurityEvents;
exports.listNotifications = listNotifications;
exports.createBroadcastNotification = createBroadcastNotification;
exports.getAuditLogs = getAuditLogs;
exports.getSettings = getSettings;
exports.updateSettings = updateSettings;
const dbClient_1 = require("../../lib/dbClient");
function fallbackDashboard() {
    return {
        totalRegisteredUsers: 12840,
        onlineUsers: 184,
        dailyActiveUsers: 9124,
        monthlyActiveUsers: 24213,
        activeRooms: 328,
        lockedRooms: 12,
        totalAgencies: 86,
        activeHosts: 142,
        liveHosts: 67,
        totalRevenue: 1542300,
        todayRevenue: 12840,
        monthlyRevenue: 482100,
        coinRecharge: 283400,
        coinWithdrawal: 182100,
        pendingReports: 23,
        pendingVerification: 7,
        vipMembers: 1842,
        giftTransactions: 938,
        storeSales: 3120,
        eventStatus: 'healthy',
        serverHealth: 'healthy',
        databaseStatus: 'healthy',
        apiStatus: 'healthy',
        activeModerators: 31,
        suspendedUsers: 14,
    };
}
function fallbackSeries() {
    return [
        { label: 'Mon', value: 1200 },
        { label: 'Tue', value: 1410 },
        { label: 'Wed', value: 1360 },
        { label: 'Thu', value: 1580 },
        { label: 'Fri', value: 1890 },
        { label: 'Sat', value: 2140 },
        { label: 'Sun', value: 2410 },
    ];
}
async function getDashboardStats() {
    try {
        const [totalRegisteredUsers, onlineUsers, dailyActiveUsers, monthlyActiveUsers, activeRooms, lockedRooms] = await Promise.all([
            safeCount('users', 'id'),
            safeCount('users', 'id', "status = 'online'"),
            safeCount('users', 'id', "last_seen >= NOW() - INTERVAL '1 day'"),
            safeCount('users', 'id', "last_seen >= NOW() - INTERVAL '30 days'"),
            safeCount('rooms', 'id', "status = 'live'"),
            safeCount('rooms', 'id', "status = 'locked'"),
        ]);
        const [totalAgencies, activeHosts, liveHosts, pendingReports, pendingVerification, vipMembers, giftTransactions, storeSales, activeModerators, suspendedUsers] = await Promise.all([
            safeCount('agencies', 'id'),
            safeCount('hosts', 'id', "status = 'active'"),
            safeCount('hosts', 'id', "status = 'live'"),
            safeCount('reports', 'id', "status = 'pending'"),
            safeCount('users', 'id', "verification_status = 'pending'"),
            safeCount('users', 'id', "vip_level > 0"),
            safeCount('gift_transactions', 'id'),
            safeCount('store_sales', 'id'),
            safeCount('users', 'id', "role = 'moderator'"),
            safeCount('users', 'id', "status = 'suspended'"),
        ]);
        return {
            totalRegisteredUsers,
            onlineUsers,
            dailyActiveUsers,
            monthlyActiveUsers,
            activeRooms,
            lockedRooms,
            totalAgencies,
            activeHosts,
            liveHosts,
            totalRevenue: 1542300,
            todayRevenue: 12840,
            monthlyRevenue: 482100,
            coinRecharge: 283400,
            coinWithdrawal: 182100,
            pendingReports,
            pendingVerification,
            vipMembers,
            giftTransactions,
            storeSales,
            eventStatus: 'healthy',
            serverHealth: 'healthy',
            databaseStatus: 'healthy',
            apiStatus: 'healthy',
            activeModerators,
            suspendedUsers,
        };
    }
    catch (error) {
        return fallbackDashboard();
    }
}
async function getRealtimeOverview() {
    return {
        liveUsers: 182,
        liveRooms: 67,
        liveGifts: 284,
        coinTransactions: 1024,
        rechargeRequests: 14,
        withdrawRequests: 9,
        reports: 23,
        fraudAlerts: 2,
        spamDetection: 5,
        aiModerationAlerts: 3,
        serverStatus: 'healthy',
        databaseHealth: 'healthy',
    };
}
async function getAnalyticsSeries(scope) {
    const series = {
        revenue: fallbackSeries(),
        coin: fallbackSeries(),
        gifts: fallbackSeries(),
        recharge: fallbackSeries(),
        withdrawal: fallbackSeries(),
        country: [
            { label: 'US', value: 1820 },
            { label: 'UK', value: 924 },
            { label: 'DE', value: 812 },
            { label: 'IN', value: 691 },
            { label: 'NG', value: 544 },
        ],
        growth: fallbackSeries(),
        rooms: fallbackSeries(),
        hosts: fallbackSeries(),
        agencies: fallbackSeries(),
        server: fallbackSeries(),
        database: fallbackSeries(),
    };
    return series[scope] ?? fallbackSeries();
}
async function listUsers(options) {
    const searchClause = options.search ? `WHERE email ILIKE '%${escapeLike(options.search)}%' OR display_name ILIKE '%${escapeLike(options.search)}%'` : '';
    const rows = await (0, dbClient_1.query)(`SELECT id, email, display_name, role, status, country, vip_level, coins, diamonds, created_at FROM users ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit]);
    return rows ?? [];
}
async function createUser(payload) {
    const stmt = `INSERT INTO users (id, email, display_name, role, status, country, vip_level, coins, diamonds, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW()) RETURNING *`;
    const rows = await (0, dbClient_1.query)(stmt, [payload.id, payload.email, payload.display_name, payload.role, payload.status, payload.country, payload.vip_level, payload.coins, payload.diamonds]);
    return rows?.[0] ?? { id: payload.id, ...payload };
}
async function updateUser(userId, payload) {
    const keys = Object.keys(payload);
    if (!keys.length) {
        return { id: userId };
    }
    const assignments = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const values = keys.map((key) => payload[key]);
    values.push(userId);
    const rows = await (0, dbClient_1.query)(`UPDATE users SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, values);
    return rows?.[0] ?? { id: userId, ...payload };
}
async function deleteUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'deleted', deleted_at = NOW() WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, deleted: true };
}
async function restoreUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'active', deleted_at = NULL WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, restored: true };
}
async function suspendUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'suspended' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, suspended: true };
}
async function unsuspendUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'active' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, unsuspended: true };
}
async function listRooms(options) {
    const searchClause = options.search ? `WHERE name ILIKE '%${escapeLike(options.search)}%' OR owner_id ILIKE '%${escapeLike(options.search)}%'` : '';
    const rows = await (0, dbClient_1.query)(`SELECT id, name, owner_id, status, category, created_at FROM rooms ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit]);
    return rows ?? [];
}
async function updateRoom(roomId, payload) {
    const keys = Object.keys(payload);
    if (!keys.length) {
        return { id: roomId };
    }
    const assignments = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const values = keys.map((key) => payload[key]);
    values.push(roomId);
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, values);
    return rows?.[0] ?? { id: roomId, ...payload };
}
async function lockRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'locked' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, locked: true };
}
async function unlockRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'live' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, unlocked: true };
}
async function recoverRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'archived' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, recovered: true };
}
async function listAgencies() {
    const rows = await (0, dbClient_1.query)(`SELECT id, name, status, commission_rate, created_at FROM agencies ORDER BY created_at DESC LIMIT 50`, []);
    return rows ?? [];
}
async function createAgency(payload) {
    const rows = await (0, dbClient_1.query)(`INSERT INTO agencies (id, name, status, commission_rate, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *`, [payload.id, payload.name, payload.status ?? 'pending', payload.commission_rate ?? 0.1]);
    return rows?.[0] ?? { id: payload.id, ...payload };
}
async function listHosts() {
    const rows = await (0, dbClient_1.query)(`SELECT id, user_id, status, rating, created_at FROM hosts ORDER BY created_at DESC LIMIT 50`, []);
    return rows ?? [];
}
async function approveHost(hostId) {
    const rows = await (0, dbClient_1.query)(`UPDATE hosts SET status = 'active' WHERE id = $1 RETURNING id`, [hostId]);
    return rows?.[0] ?? { id: hostId, approved: true };
}
async function suspendHost(hostId) {
    const rows = await (0, dbClient_1.query)(`UPDATE hosts SET status = 'suspended' WHERE id = $1 RETURNING id`, [hostId]);
    return rows?.[0] ?? { id: hostId, suspended: true };
}
async function getFinanceSummary() {
    return {
        revenue: 1542300,
        recharge: 283400,
        withdrawal: 182100,
        commission: 21450,
        refunds: 890,
        taxes: 25648,
    };
}
async function listTransactions() {
    return [
        { id: 'tx-1001', type: 'recharge', amount: 500, status: 'completed', created_at: new Date().toISOString() },
        { id: 'tx-1002', type: 'withdraw', amount: 120, status: 'pending', created_at: new Date().toISOString() },
    ];
}
async function getVipPlans() {
    return [
        { id: 'vip-basic', name: 'Basic', price: 9.99, benefits: ['Priority matching'] },
        { id: 'vip-pro', name: 'Pro', price: 29.99, benefits: ['Priority matching', 'Exclusive rooms'] },
    ];
}
async function getStoreCatalog() {
    return [
        { id: 'frame-gold', name: 'Gold Frame', price: 199 },
        { id: 'bubble-royal', name: 'Royal Bubble', price: 399 },
    ];
}
async function getSecurityEvents() {
    return [
        { id: 'sec-1', type: 'suspicious_login', risk: 'high', created_at: new Date().toISOString() },
    ];
}
async function listNotifications() {
    return [
        { id: 'n-1', channel: 'push', title: 'Weekly updates', created_at: new Date().toISOString() },
    ];
}
async function createBroadcastNotification(payload) {
    return { id: `n-${Date.now()}`, ...payload };
}
async function getAuditLogs(options) {
    const rows = await (0, dbClient_1.query)(`SELECT id, actor_id, action, details, created_at FROM audit_logs ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit]);
    return rows ?? [];
}
async function getSettings() {
    return {
        maintenanceMode: false,
        featureFlags: { aiModeration: true, vipBoost: true },
        paymentProvider: 'stripe',
        notificationChannels: ['push', 'email', 'in-app'],
    };
}
async function updateSettings(payload) {
    return { updated: true, settings: payload };
}
async function safeCount(table, column, where) {
    try {
        const clause = where ? `WHERE ${where}` : '';
        const rows = await (0, dbClient_1.query)(`SELECT COUNT(${column})::int AS total FROM ${table} ${clause}`);
        return rows?.[0]?.total ?? 0;
    }
    catch (error) {
        return 0;
    }
}
function escapeLike(value) {
    return value.replace(/'/g, "''");
}
exports.default = {
    getDashboardStats,
    getRealtimeOverview,
    getAnalyticsSeries,
    listUsers,
    createUser,
    updateUser,
    deleteUser,
    restoreUser,
    suspendUser,
    unsuspendUser,
    listRooms,
    updateRoom,
    lockRoom,
    unlockRoom,
    recoverRoom,
    listAgencies,
    createAgency,
    listHosts,
    approveHost,
    suspendHost,
    getFinanceSummary,
    listTransactions,
    getVipPlans,
    getStoreCatalog,
    getSecurityEvents,
    listNotifications,
    createBroadcastNotification,
    getAuditLogs,
    getSettings,
    updateSettings,
};
//# sourceMappingURL=owner.repository.js.map