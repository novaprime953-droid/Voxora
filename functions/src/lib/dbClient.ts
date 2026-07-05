import sql from '../db'

const dbClient = sql as unknown as (...args: any[]) => Promise<any>

export async function query(queryText: string, params?: any[]) {
  try {
    if (params && params.length) {
      return await dbClient(queryText, ...params)
    }
    return await dbClient(queryText)
  } catch (err) {
    console.error('DB query error', err)
    throw err
  }
}

export default dbClient
