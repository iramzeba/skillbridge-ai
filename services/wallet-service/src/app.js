require('dotenv').config()
const express = require('express');
const cors = require('cors')
const morgan = require('morgan')
const ConnectDB = require('./config/db')
const helmet = require('helmet')
const PORT = process.env.PORT || 8004
const walletroutes = require('./routes/walletRoutes')
const adminRoutes = require('./routes/adminRoutes')
const adminSettingRoutes = require('./routes/adminSettingRoute')

const consumeEvents = require('./service/eventConsumer')
const {connectRedis} = require('./config/redis')
const {connectProducer} = require('./config/kafka')
const app = express()
//Connect DB
ConnectDB()
consumeEvents()
connectProducer()
connectRedis()
//middleware
app.use(cors())
app.use(helmet())
app.use(express.json())
app.use(morgan('dev'))
app.use('/api/wallet',walletroutes)
app.use('/api/wallet/admin',adminRoutes)
app.use('/api/wallet/admin',adminSettingRoutes)

app.get('/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:'Wallet service healthy'
    })
})

app.listen(PORT,()=>{
console.log(  `Wallet Service running on ${PORT}`);
})