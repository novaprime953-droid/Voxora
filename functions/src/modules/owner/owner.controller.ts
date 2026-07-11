import type { Request, Response } from 'express'
import * as service from './owner.service'

function handleError(res: Response, error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : fallback
  res.status(403).json({ ok: false, error: message })
}

export async function getDashboard(req: Request, res: Response) {
  try {
    const data = await service.getDashboard(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load owner dashboard')
  }
}

export async function getRealtime(req: Request, res: Response) {
  try {
    const data = await service.getRealtime(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load real-time overview')
  }
}

export async function getAnalytics(req: Request, res: Response) {
  try {
    const scope = String(req.params.scope || req.query.scope || 'revenue')
    const data = await service.getAnalytics(req as any, scope)
    res.json({ ok: true, scope, data })
  } catch (error) {
    handleError(res, error, 'Failed to load analytics')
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

export async function createUser(req: Request, res: Response) {
  try {
    const data = await service.createUser(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create user')
  }
}

export async function updateUser(req: Request, res: Response) {
  try {
    const data = await service.updateUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to update user')
  }
}

export async function deleteUser(req: Request, res: Response) {
  try {
    const data = await service.deleteUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to delete user')
  }
}

export async function restoreUser(req: Request, res: Response) {
  try {
    const data = await service.restoreUser(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to restore user')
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

export async function listRooms(req: Request, res: Response) {
  try {
    const data = await service.listRooms(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list rooms')
  }
}

export async function updateRoom(req: Request, res: Response) {
  try {
    const data = await service.updateRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to update room')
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

export async function recoverRoom(req: Request, res: Response) {
  try {
    const data = await service.recoverRoom(req as any, req.params.roomId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to recover room')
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

export async function createAgency(req: Request, res: Response) {
  try {
    const data = await service.createAgency(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create agency')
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

export async function getFinance(req: Request, res: Response) {
  try {
    const data = await service.getFinance(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load finance summary')
  }
}

export async function listTransactions(req: Request, res: Response) {
  try {
    const data = await service.listTransactions(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list transactions')
  }
}

export async function getVipPlans(req: Request, res: Response) {
  try {
    const data = await service.getVipPlans(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load VIP plans')
  }
}

export async function getStoreCatalog(req: Request, res: Response) {
  try {
    const data = await service.getStoreCatalog(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load store catalog')
  }
}

export async function getSecurityEvents(req: Request, res: Response) {
  try {
    const data = await service.getSecurityEvents(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load security events')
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

export async function getAuditLogs(req: Request, res: Response) {
  try {
    const data = await service.getAuditLogs(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load audit logs')
  }
}

export async function getSettings(req: Request, res: Response) {
  try {
    const data = await service.getSettings(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load settings')
  }
}

export async function updateSettings(req: Request, res: Response) {
  try {
    const data = await service.updateSettings(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to update settings')
  }
}
