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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = createRoom;
exports.getRoom = getRoom;
exports.listRooms = listRooms;
exports.joinRoom = joinRoom;
exports.leaveRoom = leaveRoom;
exports.updateRoom = updateRoom;
exports.requestSeat = requestSeat;
exports.approveSeatRequest = approveSeatRequest;
exports.sendMessage = sendMessage;
exports.announceRoom = announceRoom;
const repo = __importStar(require("./room.repository"));
const auditLog_1 = require("../../lib/auditLog");
const notificationService_1 = require("../../lib/notificationService");
const room_engine_1 = __importDefault(require("./room.engine"));
async function createRoom(input) {
    const room = await repo.createRoom(input);
    await room_engine_1.default.createRoomRecord(input);
    await (0, auditLog_1.logAction)(input.hostId, 'create_room', { roomId: room?.id });
    return room;
}
async function getRoom(roomId) {
    return repo.getRoomById(roomId);
}
async function listRooms() {
    return repo.listRooms();
}
async function joinRoom(roomId, userId) {
    const member = await repo.joinRoom(roomId, userId);
    await (0, auditLog_1.logAction)(userId, 'join_room', { roomId });
    await (0, notificationService_1.sendInAppNotification)(userId, 'room_join', { roomId });
    return member;
}
async function leaveRoom(roomId, userId) {
    await repo.leaveRoom(roomId, userId);
    await (0, auditLog_1.logAction)(userId, 'leave_room', { roomId });
    return true;
}
async function updateRoom(roomId, changes, actorId) {
    const room = await repo.updateRoom(roomId, changes);
    await room_engine_1.default.logRoomAction(roomId, actorId || roomId, 'update_room', changes);
    await (0, auditLog_1.logAction)(actorId || roomId, 'update_room', { roomId, changes });
    return room;
}
async function requestSeat(roomId, userId, seatId) {
    return room_engine_1.default.createSeatRequest(roomId, userId, seatId);
}
async function approveSeatRequest(requestId) {
    return room_engine_1.default.approveSeatRequest(requestId);
}
async function sendMessage(roomId, userId, content) {
    return room_engine_1.default.createRoomMessage(roomId, userId, content);
}
async function announceRoom(roomId, actorId, content) {
    await room_engine_1.default.createRoomEvent(roomId, 'announcement', { actorId, content });
    return { ok: true };
}
exports.default = { createRoom, getRoom, listRooms, joinRoom, leaveRoom, updateRoom, requestSeat, approveSeatRequest, sendMessage, announceRoom };
//# sourceMappingURL=room.service.js.map