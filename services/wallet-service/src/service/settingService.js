const Setting = require('../models/PlatformSetting')
const {redisClient} = require('../config/redis')

const adminSetting = async()=>{

const cachedData = await redisClient.get('platform_settings')
 console.log('✅ Cache Hit! Data found in Redis.');
if(cachedData){
    return JSON.parse(cachedData)

}
       const setting = await Setting.findOne();
        if(!setting){
           throw new Error('Settings not found');
        }
        await redisClient.set('platform_settings',JSON.stringify(setting))

          return setting
        
  
}

module.exports ={
    adminSetting
}