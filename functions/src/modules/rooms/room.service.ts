import * as repo from './room.repository'
import { logAction } from '../../lib/auditLog'
import { sendInAppNotification } from '../../lib/notificationService'
import engine from './room.engine'

export async function createRoom(input: any) {
  const room = await repo.createRoom(input)
  await engine.createRoomRecord(input)
  await logAction(input.hostId, 'create_room', { roomId: room?.id })
  return room
}

export async function getRoom(roomId: string) {
  return repo.getRoomById(roomId)
}

export async function listRooms() {
  return repo.listRooms()
}

export async function joinRoom(roomId: string, userId: string) {
  const member = await repo.joinRoom(roomId, userId)
  await logAction(userId, 'join_room', { roomId })
  await sendInAppNotification(userId, 'room_join', { roomId })
  return member
}

export async function leaveRoom(roomId: string, userId: string) {
  await repo.leaveRoom(roomId, userId)
  await logAction(userId, 'leave_room', { roomId })
  return true
}

export async function updateRoom(roomId: string, changes: any, actorId?: string) {
  const room = await repo.updateRoom(roomId, changes)
  await engine.logRoomAction(roomId, actorId || roomId, 'update_room', changes)
  await logAction(actorId || roomId, 'update_room', { roomId, changes })
  return room
}

export async function requestSeat(roomId: string, userId: string, seatId: string) {
  return engine.createSeatRequest(roomId, userId, seatId)
}

export async function approveSeatRequest(requestId: string) {
  return engine.approveSeatRequest(requestId)
}

export async function sendMessage(roomId: string, userId: string, content: string) {
  return engine.createRoomMessage(roomId, userId, content)
}

export async function announceRoom(roomId: string, actorId: string, content: string) {
  await engine.createRoomEvent(roomId, 'announcement', { actorId, content })
  return { ok: true }
}

export default { createRoom, getRoom, listRooms, joinRoom, leaveRoom, updateRoom, requestSeat, approveSeatRequest, sendMessage, announceRoom }
