const {redisClient} = require('../config/redis')
const Reward = require('../models/Reward');

const rewardsService = async()=>{
    const cachedData =await redisClient.get('rewards_setting');
    if(cachedData){
        return JSON.parse(cachedData)
    }
const reward = await Reward.find();
if(!reward){
throw new Error('no data found')
}
 await redisClient.set('rewards_setting',JSON.stringify(reward))
 return reward
}

module.exports ={
    rewardsService
}