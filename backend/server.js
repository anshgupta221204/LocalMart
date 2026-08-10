const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const connectDB = require('./config/db')

const userRoutes = require('./routes/userRoutes')
const authRoutes = require('./routes/authRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log('Incoming request:', req.method, req.url)
  next()
})

app.get('/', (req, res) => {
  res.send('LocalMart Backend is running!')
})

app.use('/users', userRoutes)
app.use('/auth', authRoutes)

connectDB()

app.listen(PORT, () => {
  console.log(`LocalMart backend running on http://localhost:${PORT}`)
})