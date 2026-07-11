import { z } from 'zod'

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  search: z.string().optional(),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).optional(),
})

export function normalizePagination(query: Record<string, unknown>) {
  const parsed = paginationSchema.safeParse(query)
  return parsed.success ? parsed.data : { page: 1, limit: 50 }
}

export const moderationActionSchema = z.object({
  action: z.enum(['warn', 'mute_voice', 'mute_chat', 'kick', 'temporary_ban', 'permanent_ban', 'suspend', 'restore', 'blacklist', 'whitelist', 'freeze_wallet', 'unfreeze_wallet', 'verify', 'reject_verification']),
  reason: z.string().min(3).max(1000),
  targetType: z.string().optional(),
  targetId: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
})

export const reportActionSchema = z.object({
  status: z.enum(['accepted', 'rejected', 'resolved', 'escalated', 'reopened']),
  reason: z.string().min(3).max(1000),
  notes: z.string().max(4000).optional(),
})

export function validateModerationActionPayload(payload: unknown) {
  return moderationActionSchema.parse(payload)
}

export function validateReportActionPayload(payload: unknown) {
  return reportActionSchema.parse(payload)
}
