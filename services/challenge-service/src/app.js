require('dotenv').config()
const express = require('express');
const cors = require('cors')
const morgan = require('morgan')
const connectDB = require('./config/db')
const {connectRedis} = require('./config/redis')
const helmet = require('helmet')
const {connectProducer} = require('./config/kafka')
const challengeRouter = require('./routes/challengeRoutes')
const adminRoutes = require('./routes/adminRoutes')
const internalGuard = require('./middleware/internalGuard') 
const PORT = process.env.PORT || 8003


const app = express()
//Connect DB
connectDB()
connectProducer()
connectRedis()
//middleware
app.use(cors())
app.use(helmet())
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/challenge',internalGuard,challengeRouter)
app.use('/api/challenge/admin',adminRoutes)
app.get('/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:'Challenge service healthy'
    })
})

app.listen(PORT,()=>{
console.log(  `Challenge Service running on ${PORT}`);
})