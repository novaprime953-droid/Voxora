import { Request, Response } from 'express'
import * as service from './room.service'

export async function handleCreateRoom(req: Request, res: Response) {
  try {
    const room = await service.createRoom(req.body)
    res.json({ ok: true, room })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to create room' })
  }
}

export async function handleGetRoom(req: Request, res: Response) {
  try {
    const room = await service.getRoom(req.params.roomId)
    res.json({ ok: true, room })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to load room' })
  }
}

export async function handleListRooms(_req: Request, res: Response) {
  try {
    const rooms = await service.listRooms()
    res.json({ ok: true, rooms })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to list rooms' })
  }
}

export async function handleJoinRoom(req: Request, res: Response) {
  try {
    const member = await service.joinRoom(req.params.roomId, req.body.userId)
    res.json({ ok: true, member })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to join room' })
  }
}

export async function handleLeaveRoom(req: Request, res: Response) {
  try {
    const ok = await service.leaveRoom(req.params.roomId, req.body.userId)
    res.json({ ok })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to leave room' })
  }
}

export async function handleUpdateRoom(req: Request, res: Response) {
  try {
    const room = await service.updateRoom(req.params.roomId, req.body, req.headers['x-user-id'] as string | undefined)
    res.json({ ok: true, room })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to update room' })
  }
}

export async function handleRequestSeat(req: Request, res: Response) {
  try {
    const request = await service.requestSeat(req.params.roomId, req.body.userId, req.body.seatId)
    res.json({ ok: true, request })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to request seat' })
  }
}

export async function handleApproveSeatRequest(req: Request, res: Response) {
  try {
    const request = await service.approveSeatRequest(req.params.requestId)
    res.json({ ok: true, request })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to approve seat request' })
  }
}

export async function handleSendMessage(req: Request, res: Response) {
  try {
    const message = await service.sendMessage(req.params.roomId, req.body.userId, req.body.content)
    res.json({ ok: true, message })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to send message' })
  }
}

export async function handleAnnounceRoom(req: Request, res: Response) {
  try {
    const result = await service.announceRoom(req.params.roomId, req.body.actorId, req.body.content)
    res.json(result)
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to announce room' })
  }
}

export default { handleCreateRoom, handleGetRoom, handleListRooms, handleJoinRoom, handleLeaveRoom, handleUpdateRoom, handleRequestSeat, handleApproveSeatRequest, handleSendMessage, handleAnnounceRoom }
