import type { Request, Response, NextFunction } from 'express'

export function requireSuperAdmin(req: Request, res: Response, next: NextFunction) {
  const role = String(req.headers['x-user-role'] || '').toLowerCase()
  const superAdminHeader = String(req.headers['x-super-admin'] || '').toLowerCase()
  const ownerHeader = String(req.headers['x-owner'] || '').toLowerCase()
  const managerHeader = String(req.headers['x-manager'] || '').toLowerCase()

  const allowed = role === 'super_admin' || role === 'owner' || role === 'manager' || role === 'general_manager' || superAdminHeader === 'true' || ownerHeader === 'true' || managerHeader === 'true'
  if (!allowed) {
    return res.status(403).json({ ok: false, error: 'Super Admin access required' })
  }

  if (role === 'owner' || role === 'manager' || role === 'general_manager') {
    return res.status(403).json({ ok: false, error: 'Insufficient privilege for this operation' })
  }

  return next()
}
