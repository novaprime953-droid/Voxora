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
const service = __importStar(require("./manager.service"));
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
        handleError(res, error, 'Failed to load manager dashboard');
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
async function updateUserProfile(req, res) {
    try {
        const data = await service.updateUserProfile(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to update profile');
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
async function banUser(req, res) {
    try {
        const data = await service.banUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to ban user');
    }
}
async function muteUser(req, res) {
    try {
        const data = await service.muteUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to mute user');
    }
}
async function unmuteUser(req, res) {
    try {
        const data = await service.unmuteUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to unmute user');
    }
}
async function resetPassword(req, res) {
    try {
        const data = await service.resetPassword(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to reset password');
    }
}
async function verifyUser(req, res) {
    try {
        const data = await service.verifyUser(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to verify user');
    }
}
async function approveKyc(req, res) {
    try {
        const data = await service.approveKyc(req, req.params.userId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to approve KYC');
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
async function closeRoom(req, res) {
    try {
        const data = await service.closeRoom(req, req.params.roomId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to close room');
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
async function restoreHost(req, res) {
    try {
        const data = await service.restoreHost(req, req.params.hostId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to restore host');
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
async function approveAgency(req, res) {
    try {
        const data = await service.approveAgency(req, req.params.agencyId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to approve agency');
    }
}
async function suspendAgency(req, res) {
    try {
        const data = await service.suspendAgency(req, req.params.agencyId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to suspend agency');
    }
}
async function listReports(req, res) {
    try {
        const data = await service.listReports(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list reports');
    }
}
async function resolveReport(req, res) {
    try {
        const data = await service.resolveReport(req, req.params.reportId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to resolve report');
    }
}
async function rejectReport(req, res) {
    try {
        const data = await service.rejectReport(req, req.params.reportId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to reject report');
    }
}
async function escalateReport(req, res) {
    try {
        const data = await service.escalateReport(req, req.params.reportId);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to escalate report');
    }
}
async function listEvents(req, res) {
    try {
        const data = await service.listEvents(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list events');
    }
}
async function createEvent(req, res) {
    try {
        const data = await service.createEvent(req);
        res.status(201).json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to create event');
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
async function getAnalytics(req, res) {
    try {
        const data = await service.getAnalytics(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to load analytics');
    }
}
async function listTasks(req, res) {
    try {
        const data = await service.listTasks(req);
        res.json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to list tasks');
    }
}
async function createTask(req, res) {
    try {
        const data = await service.createTask(req);
        res.status(201).json({ ok: true, data });
    }
    catch (error) {
        handleError(res, error, 'Failed to create task');
    }
}
//# sourceMappingURL=manager.controller.js.map