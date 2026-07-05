import express from 'express'
import bodyParser from 'body-parser'
import { handleSyncUser } from '../modules/auth/auth.controller'

const router = express.Router()
router.use(bodyParser.json())

router.post('/sync', handleSyncUser)

export default router
