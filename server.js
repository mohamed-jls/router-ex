import express from 'express'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import { logger, lastHandler } from './middlewares/middlewares.js'

const app = express()

app.use(express.json())

app.use(logger)

app.use('/users', userRouter)
app.use('/products', productRouter)

app.use(lastHandler)

app.listen(3001, () => console.log('server running on http://localhost:3001/'))