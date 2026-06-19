require('dotenv').config()
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const helmet = require('helmet')
 const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const PORT = process.env.PORT

const app = express()

//DB connection
connectDB()

//middleware
//app.use(cors())
app.use(cookieParser())
app.use(helmet())
app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())
//Routes
app.use('/api/auth',authRoutes)

app.get('/',(req,res)=>{
  
    res.send('Auth Service  runningg')
})

app.get('/health',(req,res)=>res.json({status:"OK"}))

app.listen(PORT,()=>{
    
console.log(  `Auth Service running on ${PORT}`);
})