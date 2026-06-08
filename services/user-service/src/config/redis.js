const redis = require('redis')
const redisClient = redis.createClient({
    url:process.env.REDIS_URL
})

redisClient.on('error',(err)=>{
    console.error('redis error',err);
})

const connectRedis = async()=>{
    await redisClient.connect()
    console.log('Redis connected');
    
}

module.exports={
    redisClient,
    connectRedis
}