import type { Request, Response } from 'express'
import * as service from './manager.service'

function handleError(res: Response, error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : fallback
  res.status(403).json({ ok: false, error: message })
}

export async function getDashboard(req: Request, res: Response) {
  try {
    const data = await service.getDashboard(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load manager dashboard')
  }
}

export async function listUsers(req: Request, res: Response) {
  try {
    const data = await service.listUsers(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list users')
  }
}

export async function updateUserProfile(req: Request, res: Response) {
  try {
    const data = await service.updateUserProfile(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to update profile')
  }
}

export async function suspendUser(req: Request, res: Response) {
  try {
    const data = await service.suspendUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to suspend user')
  }
}

export async function unsuspendUser(req: Request, res: Response) {
  try {
    const data = await service.unsuspendUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to unsuspend user')
  }
}

export async function banUser(req: Request, res: Response) {
  try {
    const data = await service.banUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to ban user')
  }
}

export async function muteUser(req: Request, res: Response) {
  try {
    const data = await service.muteUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to mute user')
  }
}

export async function unmuteUser(req: Request, res: Response) {
  try {
    const data = await service.unmuteUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to unmute user')
  }
}

export async function resetPassword(req: Request, res: Response) {
  try {
    const data = await service.resetPassword(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to reset password')
  }
}

export async function verifyUser(req: Request, res: Response) {
  try {
    const data = await service.verifyUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to verify user')
  }
}

export async function approveKyc(req: Request, res: Response) {
  try {
    const data = await service.approveKyc(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to approve KYC')
  }
}

export async function listRooms(req: Request, res: Response) {
  try {
    const data = await service.listRooms(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list rooms')
  }
}

export async function lockRoom(req: Request, res: Response) {
  try {
    const data = await service.lockRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to lock room')
  }
}

export async function unlockRoom(req: Request, res: Response) {
  try {
    const data = await service.unlockRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to unlock room')
  }
}

export async function closeRoom(req: Request, res: Response) {
  try {
    const data = await service.closeRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to close room')
  }
}

export async function recoverRoom(req: Request, res: Response) {
  try {
    const data = await service.recoverRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to recover room')
  }
}

export async function listHosts(req: Request, res: Response) {
  try {
    const data = await service.listHosts(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list hosts')
  }
}

export async function approveHost(req: Request, res: Response) {
  try {
    const data = await service.approveHost(req as any, req.params.hostId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to approve host')
  }
}

export async function suspendHost(req: Request, res: Response) {
  try {
    const data = await service.suspendHost(req as any, req.params.hostId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to suspend host')
  }
}

export async function restoreHost(req: Request, res: Response) {
  try {
    const data = await service.restoreHost(req as any, req.params.hostId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to restore host')
  }
}

export async function listAgencies(req: Request, res: Response) {
  try {
    const data = await service.listAgencies(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list agencies')
  }
}

export async function approveAgency(req: Request, res: Response) {
  try {
    const data = await service.approveAgency(req as any, req.params.agencyId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to approve agency')
  }
}

export async function suspendAgency(req: Request, res: Response) {
  try {
    const data = await service.suspendAgency(req as any, req.params.agencyId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to suspend agency')
  }
}

export async function listReports(req: Request, res: Response) {
  try {
    const data = await service.listReports(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list reports')
  }
}

export async function resolveReport(req: Request, res: Response) {
  try {
    const data = await service.resolveReport(req as any, req.params.reportId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to resolve report')
  }
}

export async function rejectReport(req: Request, res: Response) {
  try {
    const data = await service.rejectReport(req as any, req.params.reportId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to reject report')
  }
}

export async function escalateReport(req: Request, res: Response) {
  try {
    const data = await service.escalateReport(req as any, req.params.reportId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to escalate report')
  }
}

export async function listEvents(req: Request, res: Response) {
  try {
    const data = await service.listEvents(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list events')
  }
}

export async function createEvent(req: Request, res: Response) {
  try {
    const data = await service.createEvent(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create event')
  }
}

export async function listNotifications(req: Request, res: Response) {
  try {
    const data = await service.listNotifications(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list notifications')
  }
}

export async function createNotification(req: Request, res: Response) {
  try {
    const data = await service.createNotification(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create notification')
  }
}

export async function getAnalytics(req: Request, res: Response) {
  try {
    const data = await service.getAnalytics(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load analytics')
  }
}

export async function listTasks(req: Request, res: Response) {
  try {
    const data = await service.listTasks(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list tasks')
  }
}

export async function createTask(req: Request, res: Response) {
  try {
    const data = await service.createTask(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create task')
  }
}
