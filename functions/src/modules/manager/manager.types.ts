export type ManagerRequest = {
  headers: Record<string, string | string[] | undefined>
  query?: Record<string, any>
  params?: Record<string, string>
  body?: any
}

export type PaginationOptions = {
  page?: number
  limit?: number
  search?: string
}
