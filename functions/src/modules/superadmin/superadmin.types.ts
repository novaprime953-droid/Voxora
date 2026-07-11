import type { Request } from 'express'

export interface SuperAdminRequest extends Request {
  headers: Request['headers'] & {
    'x-user-role'?: string
    'x-user-id'?: string
    'x-super-admin'?: string
    'x-owner'?: string
    'x-manager'?: string
  }
}

export interface PaginationQuery {
  page?: number
  limit?: number
  search?: string
  sort?: string
  order?: 'asc' | 'desc'
}

export interface ModerationActionInput {
  action: string
  reason: string
  targetType?: string
  targetId?: string
  metadata?: Record<string, unknown>
}

export interface ReportActionInput {
  status: 'accepted' | 'rejected' | 'resolved' | 'escalated' | 'reopened'
  reason: string
  notes?: string
}
