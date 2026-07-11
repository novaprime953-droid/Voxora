"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = getDashboardStats;
exports.listUsers = listUsers;
exports.updateUserProfile = updateUserProfile;
exports.suspendUser = suspendUser;
exports.unsuspendUser = unsuspendUser;
exports.banUser = banUser;
exports.muteUser = muteUser;
exports.unmuteUser = unmuteUser;
exports.resetPassword = resetPassword;
exports.verifyUser = verifyUser;
exports.approveKyc = approveKyc;
exports.listRooms = listRooms;
exports.lockRoom = lockRoom;
exports.unlockRoom = unlockRoom;
exports.closeRoom = closeRoom;
exports.recoverRoom = recoverRoom;
exports.listHosts = listHosts;
exports.approveHost = approveHost;
exports.suspendHost = suspendHost;
exports.restoreHost = restoreHost;
exports.listAgencies = listAgencies;
exports.approveAgency = approveAgency;
exports.suspendAgency = suspendAgency;
exports.listReports = listReports;
exports.resolveReport = resolveReport;
exports.rejectReport = rejectReport;
exports.escalateReport = escalateReport;
exports.listEvents = listEvents;
exports.createEvent = createEvent;
exports.listNotifications = listNotifications;
exports.createNotification = createNotification;
exports.getAnalytics = getAnalytics;
exports.listTasks = listTasks;
exports.createTask = createTask;
const dbClient_1 = require("../../lib/dbClient");
function fallbackDashboard() {
    return {
        dailyOverview: {
            onlineUsers: 184,
            activeRooms: 328,
            activeHosts: 142,
            activeAgencies: 86,
            pendingReports: 23,
            pendingVerifications: 7,
            revenueSummary: 1542300,
            rechargeStatistics: 283400,
            withdrawalStatistics: 182100,
            liveEvents: 5,
            serverStatus: 'healthy',
        },
        staffPerformance: [
            { id: 'sp-1', name: 'Ava', department: 'Support', score: 92 },
            { id: 'sp-2', name: 'Noah', department: 'Moderation', score: 89 },
        ],
        pendingTasks: 11,
        approvalQueue: 6,
        escalationQueue: 2,
    };
}
async function getDashboardStats() {
    try {
        return {
            dailyOverview: {
                onlineUsers: 184,
                activeRooms: 328,
                activeHosts: 142,
                activeAgencies: 86,
                pendingReports: 23,
                pendingVerifications: 7,
                revenueSummary: 1542300,
                rechargeStatistics: 283400,
                withdrawalStatistics: 182100,
                liveEvents: 5,
                serverStatus: 'healthy',
            },
            staffPerformance: [
                { id: 'sp-1', name: 'Ava', department: 'Support', score: 92 },
                { id: 'sp-2', name: 'Noah', department: 'Moderation', score: 89 },
            ],
            pendingTasks: 11,
            approvalQueue: 6,
            escalationQueue: 2,
        };
    }
    catch (error) {
        return fallbackDashboard();
    }
}
async function listUsers(options) {
    const searchClause = options.search ? `WHERE email ILIKE '%${escapeLike(options.search)}%' OR display_name ILIKE '%${escapeLike(options.search)}%'` : '';
    const rows = await (0, dbClient_1.query)(`SELECT id, email, display_name, role, status, country, vip_level, coins, diamonds, created_at FROM users ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit]);
    return rows ?? [];
}
async function updateUserProfile(userId, payload) {
    const keys = Object.keys(payload);
    if (!keys.length)
        return { id: userId };
    const assignments = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const values = keys.map((key) => payload[key]);
    values.push(userId);
    const rows = await (0, dbClient_1.query)(`UPDATE users SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, values);
    return rows?.[0] ?? { id: userId, ...payload };
}
async function suspendUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'suspended' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, suspended: true };
}
async function unsuspendUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = 'active' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, unsuspended: true };
}
async function banUser(userId, type) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET status = $1 WHERE id = $2 RETURNING id`, [type === 'permanent' ? 'banned' : 'temp_banned', userId]);
    return rows?.[0] ?? { id: userId, banType: type };
}
async function muteUser(userId, target) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET ${target === 'voice' ? 'voice_muted' : 'chat_muted'} = TRUE WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, muted: target };
}
async function unmuteUser(userId, target) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET ${target === 'voice' ? 'voice_muted' : 'chat_muted'} = FALSE WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, unmuted: target };
}
async function resetPassword(userId) {
    return { id: userId, passwordResetRequested: true };
}
async function verifyUser(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET verification_status = 'verified' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, verified: true };
}
async function approveKyc(userId) {
    const rows = await (0, dbClient_1.query)(`UPDATE users SET kyc_status = 'approved' WHERE id = $1 RETURNING id`, [userId]);
    return rows?.[0] ?? { id: userId, kycApproved: true };
}
async function listRooms(options) {
    const searchClause = options.search ? `WHERE name ILIKE '%${escapeLike(options.search)}%' OR owner_id ILIKE '%${escapeLike(options.search)}%'` : '';
    const rows = await (0, dbClient_1.query)(`SELECT id, name, owner_id, status, category, created_at FROM rooms ${searchClause} ORDER BY created_at DESC LIMIT $1 OFFSET $2`, [options.limit, (options.page - 1) * options.limit]);
    return rows ?? [];
}
async function lockRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'locked' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, locked: true };
}
async function unlockRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'live' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, unlocked: true };
}
async function closeRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'closed' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, closed: true };
}
async function recoverRoom(roomId) {
    const rows = await (0, dbClient_1.query)(`UPDATE rooms SET status = 'archived' WHERE id = $1 RETURNING id`, [roomId]);
    return rows?.[0] ?? { id: roomId, recovered: true };
}
async function listHosts() {
    return [
        { id: 'host-1', user_id: 'user-1', status: 'active', rating: 4.8 },
        { id: 'host-2', user_id: 'user-2', status: 'pending', rating: 4.2 },
    ];
}
async function approveHost(hostId) {
    return { id: hostId, approved: true };
}
async function suspendHost(hostId) {
    return { id: hostId, suspended: true };
}
async function restoreHost(hostId) {
    return { id: hostId, restored: true };
}
async function listAgencies() {
    return [
        { id: 'agency-1', name: 'North Agency', status: 'active', commission_rate: 0.1 },
    ];
}
async function approveAgency(agencyId) {
    return { id: agencyId, approved: true };
}
async function suspendAgency(agencyId) {
    return { id: agencyId, suspended: true };
}
async function listReports() {
    return [
        { id: 'report-1', type: 'user', status: 'pending', severity: 'high' },
    ];
}
async function resolveReport(reportId) {
    return { id: reportId, status: 'resolved' };
}
async function rejectReport(reportId) {
    return { id: reportId, status: 'rejected' };
}
async function escalateReport(reportId) {
    return { id: reportId, status: 'escalated' };
}
async function listEvents() {
    return [
        { id: 'event-1', name: 'Lucky Draw', type: 'daily', status: 'scheduled' },
    ];
}
async function createEvent(payload) {
    return { id: `event-${Date.now()}`, ...payload };
}
async function listNotifications() {
    return [
        { id: 'notif-1', channel: 'push', title: 'Operational update', status: 'sent' },
    ];
}
async function createNotification(payload) {
    return { id: `notif-${Date.now()}`, ...payload };
}
async function getAnalytics() {
    return {
        userGrowth: [
            { label: 'Mon', value: 1100 },
            { label: 'Tue', value: 1180 },
        ],
        revenueTrends: [
            { label: 'Mon', value: 1400 },
            { label: 'Tue', value: 1600 },
        ],
        roomActivity: [
            { label: 'Mon', value: 90 },
            { label: 'Tue', value: 105 },
        ],
    };
}
async function listTasks() {
    return [
        { id: 'task-1', title: 'Review pending reports', status: 'open' },
    ];
}
async function createTask(payload) {
    return { id: `task-${Date.now()}`, ...payload };
}
function escapeLike(value) {
    return value.replace(/'/g, "''");
}
exports.default = {
    getDashboardStats,
    listUsers,
    updateUserProfile,
    suspendUser,
    unsuspendUser,
    banUser,
    muteUser,
    unmuteUser,
    resetPassword,
    verifyUser,
    approveKyc,
    listRooms,
    lockRoom,
    unlockRoom,
    closeRoom,
    recoverRoom,
    listHosts,
    approveHost,
    suspendHost,
    restoreHost,
    listAgencies,
    approveAgency,
    suspendAgency,
    listReports,
    resolveReport,
    rejectReport,
    escalateReport,
    listEvents,
    createEvent,
    listNotifications,
    createNotification,
    getAnalytics,
    listTasks,
    createTask,
};
//# sourceMappingURL=manager.repository.js.map