import type { Request, Response } from 'express'
import * as service from './superadmin.service'

function handleError(res: Response, error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : fallback
  res.status(403).json({ ok: false, error: message })
}

export async function getDashboard(req: Request, res: Response) {
  try {
    const data = await service.getDashboard(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load dashboard')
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

export async function getUserProfile(req: Request, res: Response) {
  try {
    const data = await service.getUserProfile(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load profile')
  }
}

export async function getUserActivity(req: Request, res: Response) {
  try {
    const data = await service.getUserActivity(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load activity')
  }
}

export async function getUserWallet(req: Request, res: Response) {
  try {
    const data = await service.getUserWallet(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load wallet')
  }
}

export async function getUserDevices(req: Request, res: Response) {
  try {
    const data = await service.getUserDevices(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load devices')
  }
}

export async function getUserLoginHistory(req: Request, res: Response) {
  try {
    const data = await service.getUserLoginHistory(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load login history')
  }
}

export async function getUserReports(req: Request, res: Response) {
  try {
    const data = await service.getUserReports(req as any, req.params.userId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to load reports')
  }
}

export async function applyModerationAction(req: Request, res: Response) {
  try {
    const data = await service.applyModerationAction(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to apply moderation action')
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

export async function listReports(req: Request, res: Response) {
  try {
    const data = await service.listReports(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list reports')
  }
}

export async function handleReportAction(req: Request, res: Response) {
  try {
    const data = await service.handleReportAction(req as any, req.params.reportId)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to process report action')
  }
}

export async function listAppeals(req: Request, res: Response) {
  try {
    const data = await service.listAppeals(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list appeals')
  }
}

export async function listContentReviews(req: Request, res: Response) {
  try {
    const data = await service.listContentReviews(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list content reviews')
  }
}

export async function listVerificationRequests(req: Request, res: Response) {
  try {
    const data = await service.listVerificationRequests(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list verification requests')
  }
}

export async function listAnnouncements(req: Request, res: Response) {
  try {
    const data = await service.listAnnouncements(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list announcements')
  }
}

export async function createAnnouncement(req: Request, res: Response) {
  try {
    const data = await service.createAnnouncement(req as any)
    res.status(201).json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to create announcement')
  }
}

export async function updateAnnouncement(req: Request, res: Response) {
  try {
    const data = await service.updateAnnouncement(req as any, req.params.announcementId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to update announcement')
  }
}

export async function deleteAnnouncement(req: Request, res: Response) {
  try {
    const data = await service.deleteAnnouncement(req as any, req.params.announcementId)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to delete announcement')
  }
}

export async function listSecurityAlerts(req: Request, res: Response) {
  try {
    const data = await service.listSecurityAlerts(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list security alerts')
  }
}

export async function listFraudEvents(req: Request, res: Response) {
  try {
    const data = await service.listFraudEvents(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list fraud events')
  }
}

export async function listAuditLogs(req: Request, res: Response) {
  try {
    const data = await service.listAuditLogs(req as any)
    res.json({ ok: true, data })
  } catch (error) {
    handleError(res, error, 'Failed to list audit logs')
  }
}
