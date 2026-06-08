const UserProfile = require('../models/UserProfile')
const {redisClient} = require('../config/redis')

const getLeaderboard = async(req,res)=>{
    const cachedData = await redisClient.get('leaderboard')
    if (cachedData) {
        return JSON.parse(cachedData)
    }
    const leaderboard = await UserProfile.find().sort({xp:-1}).limit(10)
    await redisClient.set('leaderboard',JSON.stringify(leaderboard),{
     EX:60
    })
    return leaderboard
}

module.exports = getLeaderboard