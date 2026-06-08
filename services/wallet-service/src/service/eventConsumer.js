const {consumer} = require('../config/kafka')
const Wallet = require('../models/Wallet')
const Transcation = require('../models/Transactions');



const consumeEvents = async()=>{
    await consumer.subscribe({
        topic:'challenge_completed',
        fromBeginning:true
    })
    await consumer.run({
        eachMessage:async({message})=>{
       const data = JSON.parse(message.value.toString())
       const {
        userId,
        coins,
        challengeId
       } = data
       let wallet = await Wallet.findOne({userId})
       if(!wallet){
        wallet = await Wallet.create({
            userId,
            coinBalance:0,
            cashBalance:0,
            totalEarnedCoins:0
        })
       }
       wallet.coinBalance+=coins;
       wallet.totalEarnedCoins+=coins;
       await wallet.save()
const existTranscation = await Transcation.findOne({
    eventId:data.eventId
})
if(existTranscation){
    console.log('duplicate event ignored')
    return;
}
       await Transcation.create({
        eventId:data.eventId,
        userId:data.userId,
        type:'challenge_reward',
        coins:data.coins,
       description:`Reward for challenge ${challengeId}`

       })
       console.log(`wallet updated for ${userId}`);

        }
    })
}

module.exports = consumeEvents