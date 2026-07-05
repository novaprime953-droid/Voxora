import { Router } from 'express'
import { handleAnnounceRoom, handleApproveSeatRequest, handleCreateRoom, handleGetRoom, handleJoinRoom, handleLeaveRoom, handleListRooms, handleRequestSeat, handleSendMessage, handleUpdateRoom } from '../modules/rooms/room.controller'

const router = Router()

router.get('/', handleListRooms)
router.post('/', handleCreateRoom)
router.get('/:roomId', handleGetRoom)
router.post('/:roomId/join', handleJoinRoom)
router.post('/:roomId/leave', handleLeaveRoom)
router.put('/:roomId', handleUpdateRoom)
router.post('/:roomId/seats/request', handleRequestSeat)
router.post('/seat-requests/:requestId/approve', handleApproveSeatRequest)
router.post('/:roomId/messages', handleSendMessage)
router.post('/:roomId/announce', handleAnnounceRoom)

export default router
