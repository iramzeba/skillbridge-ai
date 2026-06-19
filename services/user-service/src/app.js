require('dotenv').config()
const express = require('express');
const cors = require('cors')
const morgan = require('morgan')
const connectDB = require('./config/db')
const helmet = require('helmet')
const PORT = process.env.PORT || 8002
const userRoutes = require('./routes/userRoutes')
const adminRoutes = require('./routes/adminRoutes')
const {connectRedis} = require('./config/redis')
const {connectConsumer} = require('./config/kafka')
const consumeEvents = require('./services/eventConsumer')
const internalGuard = require('./middleware/internalGuard') 
const app = express()
//Connect DB
connectDB()
connectRedis()
connectConsumer()
consumeEvents()
//middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(helmet())
app.use(express.json())
app.use(morgan('dev'))
app.use('/api/user',internalGuard,userRoutes)
app.use('/api/user/admin',internalGuard, adminRoutes)

app.get('/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:'User service healthy'
    })
})

app.listen(PORT,()=>{
console.log(  `User Service running on ${PORT}`);
})