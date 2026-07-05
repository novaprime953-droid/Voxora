import { Request, Response } from 'express'
import * as service from './wallet.service'

export async function handleGetWallet(req: Request, res: Response) {
  try {
    const wallet = await service.getWallet(req.params.userId)
    res.json({ ok: true, wallet })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to load wallet' })
  }
}

export async function handleCreditWallet(req: Request, res: Response) {
  try {
    const tx = await service.creditWallet(req.params.userId, req.body.coins ?? 0, req.body.diamonds ?? 0, req.body.reason)
    res.json({ ok: true, transaction: tx })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to credit wallet' })
  }
}

export async function handleDebitWallet(req: Request, res: Response) {
  try {
    const tx = await service.debitWallet(req.params.userId, req.body.coins ?? 0, req.body.diamonds ?? 0, req.body.reason)
    res.json({ ok: true, transaction: tx })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to debit wallet' })
  }
}

export async function handleListTransactions(req: Request, res: Response) {
  try {
    const transactions = await service.listTransactions(req.params.userId)
    res.json({ ok: true, transactions })
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Failed to list transactions' })
  }
}

export default { handleGetWallet, handleCreditWallet, handleDebitWallet, handleListTransactions }
