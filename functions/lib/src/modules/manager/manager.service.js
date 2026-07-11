"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboard = getDashboard;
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
const auditLog_1 = require("../../lib/auditLog");
const manager_validators_1 = require("./manager.validators");
const repo = __importStar(require("./manager.repository"));
function assertManager(req) {
    const role = String(req.headers['x-user-role'] || '').toLowerCase();
    const managerHeader = String(req.headers['x-manager'] || '').toLowerCase();
    if (role !== 'manager' && role !== 'general_manager' && role !== 'owner' && managerHeader !== 'true') {
        throw new Error('General Manager access required');
    }
}
function getActorId(req) {
    const actorId = req.headers['x-user-id'];
    return typeof actorId === 'string' && actorId ? actorId : null;
}
async function getDashboard(req) {
    assertManager(req);
    return repo.getDashboardStats();
}
async function listUsers(req) {
    assertManager(req);
    return repo.listUsers((0, manager_validators_1.normalizePagination)(req.query));
}
async function updateUserProfile(req, userId) {
    assertManager(req);
    const payload = (0, manager_validators_1.validateManagerActionPayload)(req.body);
    const user = await repo.updateUserProfile(userId, payload);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_update_user_profile', { userId, payload });
    return user;
}
async function suspendUser(req, userId) {
    assertManager(req);
    const user = await repo.suspendUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_suspend_user', { userId });
    return user;
}
async function unsuspendUser(req, userId) {
    assertManager(req);
    const user = await repo.unsuspendUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_unsuspend_user', { userId });
    return user;
}
async function banUser(req, userId) {
    assertManager(req);
    const payload = (0, manager_validators_1.validateManagerActionPayload)(req.body);
    const user = await repo.banUser(userId, req.body?.type ?? 'temporary');
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_ban_user', { userId, payload });
    return user;
}
async function muteUser(req, userId) {
    assertManager(req);
    const target = req.body?.target ?? 'voice';
    const user = await repo.muteUser(userId, target);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_mute_user', { userId, target });
    return user;
}
async function unmuteUser(req, userId) {
    assertManager(req);
    const target = req.body?.target ?? 'voice';
    const user = await repo.unmuteUser(userId, target);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_unmute_user', { userId, target });
    return user;
}
async function resetPassword(req, userId) {
    assertManager(req);
    const user = await repo.resetPassword(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_reset_password', { userId });
    return user;
}
async function verifyUser(req, userId) {
    assertManager(req);
    const user = await repo.verifyUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_verify_user', { userId });
    return user;
}
async function approveKyc(req, userId) {
    assertManager(req);
    const user = await repo.approveKyc(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_approve_kyc', { userId });
    return user;
}
async function listRooms(req) {
    assertManager(req);
    return repo.listRooms((0, manager_validators_1.normalizePagination)(req.query));
}
async function lockRoom(req, roomId) {
    assertManager(req);
    const room = await repo.lockRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_lock_room', { roomId });
    return room;
}
async function unlockRoom(req, roomId) {
    assertManager(req);
    const room = await repo.unlockRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_unlock_room', { roomId });
    return room;
}
async function closeRoom(req, roomId) {
    assertManager(req);
    const room = await repo.closeRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_close_room', { roomId });
    return room;
}
async function recoverRoom(req, roomId) {
    assertManager(req);
    const room = await repo.recoverRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_recover_room', { roomId });
    return room;
}
async function listHosts(req) {
    assertManager(req);
    return repo.listHosts();
}
async function approveHost(req, hostId) {
    assertManager(req);
    const host = await repo.approveHost(hostId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_approve_host', { hostId });
    return host;
}
async function suspendHost(req, hostId) {
    assertManager(req);
    const host = await repo.suspendHost(hostId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_suspend_host', { hostId });
    return host;
}
async function restoreHost(req, hostId) {
    assertManager(req);
    const host = await repo.restoreHost(hostId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_restore_host', { hostId });
    return host;
}
async function listAgencies(req) {
    assertManager(req);
    return repo.listAgencies();
}
async function approveAgency(req, agencyId) {
    assertManager(req);
    const agency = await repo.approveAgency(agencyId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_approve_agency', { agencyId });
    return agency;
}
async function suspendAgency(req, agencyId) {
    assertManager(req);
    const agency = await repo.suspendAgency(agencyId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_suspend_agency', { agencyId });
    return agency;
}
async function listReports(req) {
    assertManager(req);
    return repo.listReports();
}
async function resolveReport(req, reportId) {
    assertManager(req);
    const report = await repo.resolveReport(reportId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_resolve_report', { reportId });
    return report;
}
async function rejectReport(req, reportId) {
    assertManager(req);
    const report = await repo.rejectReport(reportId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_reject_report', { reportId });
    return report;
}
async function escalateReport(req, reportId) {
    assertManager(req);
    const report = await repo.escalateReport(reportId);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_escalate_report', { reportId });
    return report;
}
async function listEvents(req) {
    assertManager(req);
    return repo.listEvents();
}
async function createEvent(req) {
    assertManager(req);
    const event = await repo.createEvent(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_create_event', { event });
    return event;
}
async function listNotifications(req) {
    assertManager(req);
    return repo.listNotifications();
}
async function createNotification(req) {
    assertManager(req);
    const notification = await repo.createNotification(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_broadcast_notification', { notification });
    return notification;
}
async function getAnalytics(req) {
    assertManager(req);
    return repo.getAnalytics();
}
async function listTasks(req) {
    assertManager(req);
    return repo.listTasks();
}
async function createTask(req) {
    assertManager(req);
    const task = await repo.createTask(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'manager_create_task', { task });
    return task;
}
exports.default = {
    getDashboard,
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
//# sourceMappingURL=manager.service.js.map