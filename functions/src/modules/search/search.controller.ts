import { Request, Response } from 'express'
import * as service from './search.service'

export async function handleSearch(req: Request, res: Response) {
  try {
    const results = await service.search(req.query.q as string, req.headers['x-user-id'] as string | undefined)
    res.json({ ok: true, results })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Search failed' })
  }
}

export async function handleTrendingKeywords(_req: Request, res: Response) {
  try {
    const keywords = await service.getTrendingKeywords()
    res.json({ ok: true, keywords })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to load trending keywords' })
  }
}

export default { handleSearch, handleTrendingKeywords }
