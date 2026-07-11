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
const service = __importStar(require("./owner.service"));
function handleError(res, error, fallback) {
    const message = error instanceof Error ? error.message : fallback;
    res.status(403).json({ ok: false, error: message });
}
async function getDashboard(req, res) {
    try {
        const data = await service.getDashboard(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load owner dashboard');
    }
}
async function getRealtime(req, res) {
    try {
        const data = await service.getRealtime(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load real-time overview');
    }
}
async function getAnalytics(req, res) {
    try {
        const scope = String(req.params.scope || req.query.scope || 'revenue');
        const data = await service.getAnalytics(req, scope);
        res.json({ ok: true, scope, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load analytics');
    }
}
async function listUsers(req, res) {
    try {
        const data = await service.listUsers(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list users');
    }
}
async function createUser(req, res) {
    try {
        const data = await service.createUser(req);
        res.status(201).json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to create user');
    }
}
async function updateUser(req, res) {
    try {
        const data = await service.updateUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to update user');
    }
}
async function deleteUser(req, res) {
    try {
        const data = await service.deleteUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to delete user');
    }
}
async function restoreUser(req, res) {
    try {
        const data = await service.restoreUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to restore user');
    }
}
async function suspendUser(req, res) {
    try {
        const data = await service.suspendUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to suspend user');
    }
}
async function unsuspendUser(req, res) {
    try {
        const data = await service.unsuspendUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to unsuspend user');
    }
}
async function listRooms(req, res) {
    try {
        const data = await service.listRooms(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list rooms');
    }
}
async function updateRoom(req, res) {
    try {
        const data = await service.updateRoom(req, req.params.roomId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to update room');
    }
}
async function lockRoom(req, res) {
    try {
        const data = await service.lockRoom(req, req.params.roomId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to lock room');
    }
}
async function unlockRoom(req, res) {
    try {
        const data = await service.unlockRoom(req, req.params.roomId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to unlock room');
    }
}
async function recoverRoom(req, res) {
    try {
        const data = await service.recoverRoom(req, req.params.roomId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to recover room');
    }
}
async function listAgencies(req, res) {
    try {
        const data = await service.listAgencies(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list agencies');
    }
}
async function createAgency(req, res) {
    try {
        const data = await service.createAgency(req);
        res.status(201).json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to create agency');
    }
}
async function listHosts(req, res) {
    try {
        const data = await service.listHosts(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list hosts');
    }
}
async function approveHost(req, res) {
    try {
        const data = await service.approveHost(req, req.params.hostId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to approve host');
    }
}
async function suspendHost(req, res) {
    try {
        const data = await service.suspendHost(req, req.params.hostId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to suspend host');
    }
}
async function getFinance(req, res) {
    try {
        const data = await service.getFinance(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load finance summary');
    }
}
async function listTransactions(req, res) {
    try {
        const data = await service.listTransactions(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list transactions');
    }
}
async function getVipPlans(req, res) {
    try {
        const data = await service.getVipPlans(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load VIP plans');
    }
}
async function getStoreCatalog(req, res) {
    try {
        const data = await service.getStoreCatalog(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load store catalog');
    }
}
async function getSecurityEvents(req, res) {
    try {
        const data = await service.getSecurityEvents(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load security events');
    }
}
async function listNotifications(req, res) {
    try {
        const data = await service.listNotifications(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list notifications');
    }
}
async function createNotification(req, res) {
    try {
        const data = await service.createNotification(req);
        res.status(201).json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to create notification');
    }
}
async function getAuditLogs(req, res) {
    try {
        const data = await service.getAuditLogs(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load audit logs');
    }
}
async function getSettings(req, res) {
    try {
        const data = await service.getSettings(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load settings');
    }
}
async function updateSettings(req, res) {
    try {
        const data = await service.updateSettings(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to update settings');
    }
}
//# sourceMappingURL=owner.controller.js.map