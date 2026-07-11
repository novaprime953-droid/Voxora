import express from 'express'
import bodyParser from 'body-parser'
import healthRouter from './routes/health'
import authApi from './api/authApi'
import usersRouter from './routes/users'
import roomsRouter from './routes/rooms'
import walletRouter from './routes/wallet'
import notificationsRouter from './routes/notifications'
import searchRouter from './routes/search'
import voiceRouter from './routes/voice'
import ownerRouter from './routes/owner'
import managerRouter from './routes/manager'
import superAdminRouter from './routes/superadmin'

const app = express()
app.use(bodyParser.json())
app.use(healthRouter)
app.use('/auth', authApi)
app.use('/users', usersRouter)
app.use('/rooms', roomsRouter)
app.use('/wallet', walletRouter)
app.use('/notifications', notificationsRouter)
app.use('/search', searchRouter)
app.use('/voice', voiceRouter)
app.use('/owner', ownerRouter)
app.use('/manager', managerRouter)
app.use('/super-admin', superAdminRouter)

export default app
