const redis = require('redis')
const redisClient =  redis.createClient({
    url:process.env.REDIS_URL
})

redisClient.on('error',(err)=>{
    console.error('error',err)
})

const connectRedis = async()=>{
    await redisClient.connect()
    console.log('redis is connected')

}

module.exports ={
    connectRedis,
    redisClient
}