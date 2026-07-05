import { Router } from 'express'
import { handleCreditWallet, handleDebitWallet, handleGetWallet, handleListTransactions } from '../modules/wallet/wallet.controller'

const router = Router()

router.get('/:userId', handleGetWallet)
router.post('/:userId/credit', handleCreditWallet)
router.post('/:userId/debit', handleDebitWallet)
router.get('/:userId/transactions', handleListTransactions)

export default router
