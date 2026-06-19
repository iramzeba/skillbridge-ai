require('dotenv').config()

const express = require('express')
const cors = require('cors')
const  helmet  = require('helmet')
const morgan = require('morgan')
const PORT = process.env.PORT
const limiter = require('./middleware/rateLimiter')
const cookieParser = require('cookie-parser');
const errmiddleware = require('./middleware/error.middleware')
const routes = require('./routes/index')


const app = express()
app.use(cookieParser()); 
//app.use(express.json())
// MIDDLEWARE
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));




app.use(helmet({
    crossOriginResourcePolicy:false,
    crossOriginEmbedderPolicy:false
}))
app.use(morgan('dev'))

app.use(limiter)
app.use((req, res, next) => {
    console.log(`Gateway received a ${req.method} request to: ${req.url}`);
    next();
});

app.use(routes)
app.use((req, res, next) => {
    const error = new Error(`Path ${req.originalUrl} not found on this gateway`);
    error.status = 404;
    next(error);
});

// ERROR HANDLER
app.use(errmiddleware)


//HEALTH CHECK
app.get('/health',(req,res)=>res.json({status:"Gateway Active"}))


// SERVER
app.listen(PORT,()=>{
    console.log(`api-gateway  Service is  runninng ${PORT}`)
})