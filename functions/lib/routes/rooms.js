"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const room_controller_1 = require("../modules/rooms/room.controller");
const router = (0, express_1.Router)();
router.get('/', room_controller_1.handleListRooms);
router.post('/', room_controller_1.handleCreateRoom);
router.get('/:roomId', room_controller_1.handleGetRoom);
router.post('/:roomId/join', room_controller_1.handleJoinRoom);
router.post('/:roomId/leave', room_controller_1.handleLeaveRoom);
router.put('/:roomId', room_controller_1.handleUpdateRoom);
router.post('/:roomId/seats/request', room_controller_1.handleRequestSeat);
router.post('/seat-requests/:requestId/approve', room_controller_1.handleApproveSeatRequest);
router.post('/:roomId/messages', room_controller_1.handleSendMessage);
router.post('/:roomId/announce', room_controller_1.handleAnnounceRoom);
exports.default = router;
//# sourceMappingURL=rooms.js.map