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
exports.getRealtime = getRealtime;
exports.getAnalytics = getAnalytics;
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
exports.getFinance = getFinance;
exports.listTransactions = listTransactions;
exports.getVipPlans = getVipPlans;
exports.getStoreCatalog = getStoreCatalog;
exports.getSecurityEvents = getSecurityEvents;
exports.listNotifications = listNotifications;
exports.createNotification = createNotification;
exports.getAuditLogs = getAuditLogs;
exports.getSettings = getSettings;
exports.updateSettings = updateSettings;
const crypto_1 = require("crypto");
const auditLog_1 = require("../../lib/auditLog");
const owner_validators_1 = require("./owner.validators");
const repo = __importStar(require("./owner.repository"));
function assertOwner(req) {
    const role = String(req.headers['x-user-role'] || '').toLowerCase();
    const ownerHeader = String(req.headers['x-owner'] || '').toLowerCase();
    if (role !== 'owner' && ownerHeader !== 'true') {
        throw new Error('Owner access required');
    }
}
function getActorId(req) {
    const actorId = req.headers['x-user-id'];
    return typeof actorId === 'string' && actorId ? actorId : null;
}
async function getDashboard(req) {
    assertOwner(req);
    return repo.getDashboardStats();
}
async function getRealtime(req) {
    assertOwner(req);
    return repo.getRealtimeOverview();
}
async function getAnalytics(req, scope) {
    assertOwner(req);
    return repo.getAnalyticsSeries(scope);
}
async function listUsers(req) {
    assertOwner(req);
    const pagination = (0, owner_validators_1.normalizePagination)(req.query);
    return repo.listUsers(pagination);
}
async function createUser(req) {
    assertOwner(req);
    const payload = (0, owner_validators_1.validateCreateUserPayload)(req.body);
    const user = await repo.createUser({ id: (0, crypto_1.randomUUID)(), ...payload });
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_create_user', { userId: user.id, payload });
    return user;
}
async function updateUser(req, userId) {
    assertOwner(req);
    const payload = (0, owner_validators_1.validateUpdateUserPayload)(req.body);
    const user = await repo.updateUser(userId, payload);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_update_user', { userId, payload });
    return user;
}
async function deleteUser(req, userId) {
    assertOwner(req);
    const user = await repo.deleteUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_delete_user', { userId });
    return user;
}
async function restoreUser(req, userId) {
    assertOwner(req);
    const user = await repo.restoreUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_restore_user', { userId });
    return user;
}
async function suspendUser(req, userId) {
    assertOwner(req);
    const user = await repo.suspendUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_suspend_user', { userId });
    return user;
}
async function unsuspendUser(req, userId) {
    assertOwner(req);
    const user = await repo.unsuspendUser(userId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_unsuspend_user', { userId });
    return user;
}
async function listRooms(req) {
    assertOwner(req);
    const pagination = (0, owner_validators_1.normalizePagination)(req.query);
    return repo.listRooms(pagination);
}
async function updateRoom(req, roomId) {
    assertOwner(req);
    const payload = (0, owner_validators_1.validateUpdateUserPayload)(req.body);
    const room = await repo.updateRoom(roomId, payload);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_update_room', { roomId, payload });
    return room;
}
async function lockRoom(req, roomId) {
    assertOwner(req);
    const room = await repo.lockRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_lock_room', { roomId });
    return room;
}
async function unlockRoom(req, roomId) {
    assertOwner(req);
    const room = await repo.unlockRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_unlock_room', { roomId });
    return room;
}
async function recoverRoom(req, roomId) {
    assertOwner(req);
    const room = await repo.recoverRoom(roomId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_recover_room', { roomId });
    return room;
}
async function listAgencies(req) {
    assertOwner(req);
    return repo.listAgencies();
}
async function createAgency(req) {
    assertOwner(req);
    const agency = await repo.createAgency(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_create_agency', { agency });
    return agency;
}
async function listHosts(req) {
    assertOwner(req);
    return repo.listHosts();
}
async function approveHost(req, hostId) {
    assertOwner(req);
    const host = await repo.approveHost(hostId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_approve_host', { hostId });
    return host;
}
async function suspendHost(req, hostId) {
    assertOwner(req);
    const host = await repo.suspendHost(hostId);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_suspend_host', { hostId });
    return host;
}
async function getFinance(req) {
    assertOwner(req);
    return repo.getFinanceSummary();
}
async function listTransactions(req) {
    assertOwner(req);
    return repo.listTransactions();
}
async function getVipPlans(req) {
    assertOwner(req);
    return repo.getVipPlans();
}
async function getStoreCatalog(req) {
    assertOwner(req);
    return repo.getStoreCatalog();
}
async function getSecurityEvents(req) {
    assertOwner(req);
    return repo.getSecurityEvents();
}
async function listNotifications(req) {
    assertOwner(req);
    return repo.listNotifications();
}
async function createNotification(req) {
    assertOwner(req);
    const notification = await repo.createBroadcastNotification(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_broadcast_notification', { notification });
    return notification;
}
async function getAuditLogs(req) {
    assertOwner(req);
    const pagination = (0, owner_validators_1.normalizePagination)(req.query);
    return repo.getAuditLogs(pagination);
}
async function getSettings(req) {
    assertOwner(req);
    return repo.getSettings();
}
async function updateSettings(req) {
    assertOwner(req);
    const settings = await repo.updateSettings(req.body);
    await (0, auditLog_1.logAction)(getActorId(req), 'owner_update_settings', { settings });
    return settings;
}
exports.default = {
    getDashboard,
    getRealtime,
    getAnalytics,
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
    getFinance,
    listTransactions,
    getVipPlans,
    getStoreCatalog,
    getSecurityEvents,
    listNotifications,
    createNotification,
    getAuditLogs,
    getSettings,
    updateSettings,
};
//# sourceMappingURL=owner.service.js.map