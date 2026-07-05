import * as repo from './search.repository'
import { logAction } from '../../lib/auditLog'

export async function search(queryText: string, userId?: string) {
  const results = await repo.search(queryText)
  if (userId) {
    await repo.addSearchHistory(userId, queryText)
    await logAction(userId, 'search', { queryText })
  }
  return results
}

export async function getTrendingKeywords() {
  return repo.getTrendingKeywords()
}

export default { search, getTrendingKeywords }
