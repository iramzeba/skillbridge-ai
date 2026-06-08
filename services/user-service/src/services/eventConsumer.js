const {consumer} = require('../config/kafka')
const UserProfile = require('../models/UserProfile')
    const calculateLeve =require('../utils/calculateLevel')
const consumeEvents = async()=>{
    await consumer.subscribe({
        topic:'challenge_completed',
        fromBeginning:true
    })
    await consumer.run({
        eachMessage:async({
      message
        })=>{
           try {
            const data = JSON.parse(message.value.toString())
            console.log('Event Received');
            const profile = await UserProfile.findOne({
                userId:data.userId
            })
            if(!profile) return;
            profile.coins+=data.coins;
            profile.xp+=data.xp
            profile.level = calculateLeve(profile.xp)
            await profile.save();
            console.log('user reward updated');
           } catch (error) {
            console.error('Consumer error',error.message);
           }
        }
    })
}

module.exports=consumeEvents