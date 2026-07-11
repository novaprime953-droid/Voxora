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
exports.handleCreateRoom = handleCreateRoom;
exports.handleGetRoom = handleGetRoom;
exports.handleListRooms = handleListRooms;
exports.handleJoinRoom = handleJoinRoom;
exports.handleLeaveRoom = handleLeaveRoom;
exports.handleUpdateRoom = handleUpdateRoom;
exports.handleRequestSeat = handleRequestSeat;
exports.handleApproveSeatRequest = handleApproveSeatRequest;
exports.handleSendMessage = handleSendMessage;
exports.handleAnnounceRoom = handleAnnounceRoom;
const service = __importStar(require("./room.service"));
async function handleCreateRoom(req, res) {
    try {
        const room = await service.createRoom(req.body);
        res.json({ ok: true, room });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to create room' });
    }
}
async function handleGetRoom(req, res) {
    try {
        const room = await service.getRoom(req.params.roomId);
        res.json({ ok: true, room });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to load room' });
    }
}
async function handleListRooms(_req, res) {
    try {
        const rooms = await service.listRooms();
        res.json({ ok: true, rooms });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to list rooms' });
    }
}
async function handleJoinRoom(req, res) {
    try {
        const member = await service.joinRoom(req.params.roomId, req.body.userId);
        res.json({ ok: true, member });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to join room' });
    }
}
async function handleLeaveRoom(req, res) {
    try {
        const ok = await service.leaveRoom(req.params.roomId, req.body.userId);
        res.json({ ok });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to leave room' });
    }
}
async function handleUpdateRoom(req, res) {
    try {
        const room = await service.updateRoom(req.params.roomId, req.body, req.headers['x-user-id']);
        res.json({ ok: true, room });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to update room' });
    }
}
async function handleRequestSeat(req, res) {
    try {
        const request = await service.requestSeat(req.params.roomId, req.body.userId, req.body.seatId);
        res.json({ ok: true, request });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to request seat' });
    }
}
async function handleApproveSeatRequest(req, res) {
    try {
        const request = await service.approveSeatRequest(req.params.requestId);
        res.json({ ok: true, request });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to approve seat request' });
    }
}
async function handleSendMessage(req, res) {
    try {
        const message = await service.sendMessage(req.params.roomId, req.body.userId, req.body.content);
        res.json({ ok: true, message });
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to send message' });
    }
}
async function handleAnnounceRoom(req, res) {
    try {
        const result = await service.announceRoom(req.params.roomId, req.body.actorId, req.body.content);
        res.json(result);
    }
    catch (error) {
        res.status(500).json({ error: error?.message || 'Failed to announce room' });
    }
}
exports.default = { handleCreateRoom, handleGetRoom, handleListRooms, handleJoinRoom, handleLeaveRoom, handleUpdateRoom, handleRequestSeat, handleApproveSeatRequest, handleSendMessage, handleAnnounceRoom };
//# sourceMappingURL=room.controller.js.map