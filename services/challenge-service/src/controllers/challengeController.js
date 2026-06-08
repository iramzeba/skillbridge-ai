const Challenge = require('../models/Challenge')
const calculateReward = require('../utils/calculateReward')
const publishEvent = require('../services/eventProducer')
const Submission = require('../models/Submission')
const { v4: uuidv4 } = require('uuid');
const {rewardsService} = require('../services/rewardService')



const getChallenges = async(req,res)=>{
    try {
        const challenge = await Challenge.find();
        if(!challenge){
           return res.status(404).json({
           success:true,
           message:'No Challenge found' 
           })
        }
        res.status(200).json({
            success:true,
            challenge
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const submitChallenge = async(req,res)=>{
    try {
         const userId =req.headers['x-user-id'];
        const challenge = await Challenge.findById(req.params.challengeId)
       
        if(!challenge){
            return res.status(404).json({
                success:false,
                message: 'Challenge not found'
            })
        }

        const existingSubmission = await Submission.findOne({
            userId,
             challengeId:challenge.id,
        })
         if(existingSubmission){
            return res.status(400).json({
                success:false,
                message: 'Challenge submitted already'
            })
        }

         const submission = await Submission.create({
            userId,
            challengeId:challenge.id,

         })
         const rewardArray =  await rewardsService()

const matchReward = rewardArray.find(item=>item.level===challenge.difficulty)
if(!matchReward){
 console.log("Level not found! Falling back to defaults.");
    const fallback = { xp: 0, coins: 0 };
}else{

        
         await publishEvent('challenge_completed',
         {
            userId,
            eventId:uuidv4(),
            xp: matchReward.xp,
            coins:matchReward.coins,
            rewards:matchReward.coins
         }
         )
        
      return res.status(200).json({
            success:true,
            submission,
            xp: matchReward.xp,
            coins:matchReward.coins,
            
         })
        }
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}



module.exports = {
  
    getChallenges,
    submitChallenge
}
