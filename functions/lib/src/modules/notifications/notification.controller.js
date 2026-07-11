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
exports.handleListNotifications = handleListNotifications;
exports.handleMarkRead = handleMarkRead;
const service = __importStar(require("./notification.service"));
async function handleListNotifications(req, res) {
    try {
        const items = await service.listNotifications(req.params.userId);
        res.json({ ok: true, notifications: items });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to list notifications' });
    }
}
async function handleMarkRead(req, res) {
    try {
        const item = await service.markRead(req.params.notificationId, req.headers['x-user-id']);
        res.json({ ok: true, notification: item });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to mark notification as read' });
    }
}
exports.default = { handleListNotifications, handleMarkRead };
//# sourceMappingURL=notification.controller.js.map