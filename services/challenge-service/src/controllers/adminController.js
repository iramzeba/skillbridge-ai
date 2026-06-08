const Challenge = require('../models/Challenge')
const Reward = require('../models/Reward')
const {rewardsService} = require('../services/rewardService')
const {redisClient} = require('../config/redis')

const createChallenge = async(req,res)=>{
    try {
       const {
        description,
        title,
        difficulty,
        category
       } = req.body
       console.log(req.body,'body')
const challenge = await Challenge.create({
     description,
        title,
        difficulty,
        category
})
if(!challenge){
 return res.status(400).json({
            success:false,
            message:'challenge is not created'
        })
}
    return res.status(201).json({
            success:true,
          challenge
        })

    } catch (error) {
       return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}



const updateChallenge = async(req,res)=>{
    try {
  const {title,description,difficulty,category} = req.body
        const challenge = await Challenge.findOneAndUpdate({_id:req.params.challengeId},{$set:{title,description,difficulty,category}},{
            new:true,
            upsert:true
        });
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


const deleteChallenge = async(req,res)=>{
    try {

        const challenge = await Challenge.findOneAndDelete({_id:req.params.challengeId})
        if(!challenge){
           return res.status(404).json({
           success:true,
           message:'No Challenge found' 
           })
        }
       return res.status(200).json({
            success:true,
            challenge:'Deleted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

//reward
const createReward = async(req,res)=>{
    try {
        const { coins,
    xp,
    level} = req.body
const reward = await Reward.create({
    coins,
    xp,
    level
})
     await redisClient.del('rewards_setting')
 return res.status(201).json({
    success:true,
    reward
})
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


const updateReward = async(req,res)=>{
    try {
        const {id, coins,
    xp,
    level} = req.body
        const updatefields={}
       if(coins!==undefined) updatefields.level = level
    if(coins!==undefined) updatefields.coins = coins
       if(xp!==undefined) updatefields.xp = xp
const update = await Reward.findOneAndUpdate({_id:id},{$set:updatefields
},{new:true,upsert:true,runValidators:true})

console.log(update)
    if(!update){
  return res.status(404).json({
    success:false,
    message:'No record was found to update'
  })

    }
    await redisClient.del('rewards_setting')
  return res.status(200).json({
    success:true,
    data:update
  })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getRewards = async(req,res)=>{
    try {
        const reward = await rewardsService();
       
        return res.status(200).json({
            success:true,
            reward
        })
        
    } catch (error) {
          res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const deletereward = async(req,res)=>{
    try {

        const reward = await Reward.findOneAndDelete({_id:req.params.id})
        if(!reward){
           return res.status(404).json({
           success:true,
           message:'No reward found' 
           })
        }
           await redisClient.del('rewards_setting')
       return res.status(200).json({
            success:true,
            challenge:'Deleted Successfully'
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports = {
    createChallenge,
    updateChallenge,
    deleteChallenge,
    createReward,
    updateReward,
    getRewards,
    deletereward
}
