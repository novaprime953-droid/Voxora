import { Router } from 'express'
import { handleSearch, handleTrendingKeywords } from '../modules/search/search.controller'

const router = Router()

router.get('/search', handleSearch)
router.get('/trending', handleTrendingKeywords)

export default router
