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
const controller = __importStar(require("../modules/owner/owner.controller"));
const router = (0, express_1.Router)();
router.get('/dashboard', controller.getDashboard);
router.get('/realtime', controller.getRealtime);
router.get('/analytics/:scope', controller.getAnalytics);
router.get('/users', controller.listUsers);
router.post('/users', controller.createUser);
router.put('/users/:userId', controller.updateUser);
router.delete('/users/:userId', controller.deleteUser);
router.post('/users/:userId/restore', controller.restoreUser);
router.post('/users/:userId/suspend', controller.suspendUser);
router.post('/users/:userId/unsuspend', controller.unsuspendUser);
router.get('/rooms', controller.listRooms);
router.put('/rooms/:roomId', controller.updateRoom);
router.post('/rooms/:roomId/lock', controller.lockRoom);
router.post('/rooms/:roomId/unlock', controller.unlockRoom);
router.post('/rooms/:roomId/recover', controller.recoverRoom);
router.get('/agencies', controller.listAgencies);
router.post('/agencies', controller.createAgency);
router.get('/hosts', controller.listHosts);
router.post('/hosts/:hostId/approve', controller.approveHost);
router.post('/hosts/:hostId/suspend', controller.suspendHost);
router.get('/finance', controller.getFinance);
router.get('/transactions', controller.listTransactions);
router.get('/vip-plans', controller.getVipPlans);
router.get('/store-catalog', controller.getStoreCatalog);
router.get('/security-events', controller.getSecurityEvents);
router.get('/notifications', controller.listNotifications);
router.post('/notifications', controller.createNotification);
router.get('/audit-logs', controller.getAuditLogs);
router.get('/settings', controller.getSettings);
router.put('/settings', controller.updateSettings);
exports.default = router;
//# sourceMappingURL=owner.js.map