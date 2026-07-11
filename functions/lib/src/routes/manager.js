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
const express_1 = require("express");
const controller = __importStar(require("../modules/manager/manager.controller"));
const router = (0, express_1.Router)();
router.get('/dashboard', controller.getDashboard);
router.get('/users', controller.listUsers);
router.put('/users/:userId/profile', controller.updateUserProfile);
router.post('/users/:userId/suspend', controller.suspendUser);
router.post('/users/:userId/unsuspend', controller.unsuspendUser);
router.post('/users/:userId/ban', controller.banUser);
router.post('/users/:userId/mute', controller.muteUser);
router.post('/users/:userId/unmute', controller.unmuteUser);
router.post('/users/:userId/reset-password', controller.resetPassword);
router.post('/users/:userId/verify', controller.verifyUser);
router.post('/users/:userId/kyc/approve', controller.approveKyc);
router.get('/rooms', controller.listRooms);
router.post('/rooms/:roomId/lock', controller.lockRoom);
router.post('/rooms/:roomId/unlock', controller.unlockRoom);
router.post('/rooms/:roomId/close', controller.closeRoom);
router.post('/rooms/:roomId/recover', controller.recoverRoom);
router.get('/hosts', controller.listHosts);
router.post('/hosts/:hostId/approve', controller.approveHost);
router.post('/hosts/:hostId/suspend', controller.suspendHost);
router.post('/hosts/:hostId/restore', controller.restoreHost);
router.get('/agencies', controller.listAgencies);
router.post('/agencies/:agencyId/approve', controller.approveAgency);
router.post('/agencies/:agencyId/suspend', controller.suspendAgency);
router.get('/reports', controller.listReports);
router.post('/reports/:reportId/resolve', controller.resolveReport);
router.post('/reports/:reportId/reject', controller.rejectReport);
router.post('/reports/:reportId/escalate', controller.escalateReport);
router.get('/events', controller.listEvents);
router.post('/events', controller.createEvent);
router.get('/notifications', controller.listNotifications);
router.post('/notifications', controller.createNotification);
router.get('/analytics', controller.getAnalytics);
router.get('/tasks', controller.listTasks);
router.post('/tasks', controller.createTask);
exports.default = router;
//# sourceMappingURL=manager.js.map