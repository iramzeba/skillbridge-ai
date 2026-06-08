const { response } = require('express');
const Transactions = require('../models/Transactions');
const Wallet = require('../models/Wallet');
const Withdrawal = require('../models/Withdrawal');
const publishEvent = require('../service/eventProducer')

const getAllWallet = async(req,res)=>{
    try {
       const wallet = await Wallet.find();
        if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet1 not found'
            })
        }
          return res.status(200).json({
            success:true,
            wallet
        })
        
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}


const getAlllWalletDetails = async(req,res)=>{
    try {
       const wallet = await Wallet.findOne({userId:req.params.userId});
        if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet2 not found'
            })
        }
          return  res.status(200).json({
            success:true,
            wallet
        })
        
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}



const creditCoins = async(req,res)=>{
    try{
        const {userId,coinBalance,reasons} = req.body;
      const wallet = await Wallet.findOne({userId})
        if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet3 not found'
            })
        }
       wallet.coinBalance+= coinBalance
       wallet.reasons = reasons
       wallet.totalEarnedCoins+= coinBalance
              await wallet.save()
        return  res.status(201).json({
            success:true,
            message:'Bonus is rewarded',
            wallet
        })
    }catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}

const debitCoins = async(req,res)=>{
    try{
        const {userId,coins} = req.body;
      const wallet = await Wallet.findOne({userId})
        if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet4 not found'
            })
        }
       wallet.coinBalance -= coins
       wallet.totalEarnedCoins -= coins
       await wallet.save()

        return  res.status(201).json({
            success:true,
            message:'coins are debited',
            wallet
        })
    }catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}

//withdrawal management
const ALLwithdrawals = async(req,res)=>{
    console.log('all withdrawal')
    try {
        
        const withdrawal = await Withdrawal.find({status:"pending"})
          if(!withdrawal){
            return res.status(404).json({
                success:false,
                message:'withdrawal not found'
            })
        }
         return  res.status(200).json({
            success:true,
        
            withdrawal
        })
        
    } catch (error) {
        return res.status(500).json({
        success:false,
        message:error.message
       })
    }
}


const withdrawalsApprove = async(req,res)=>{
    try {
        const {id} = req.params
        const withdrawal = await Withdrawal.findById(id)
          if(!withdrawal){
            return res.status(404).json({
                success:false,
                message:'withdrawal not found'
            })
        }
        if(withdrawal.status!=='pending'){
             return res.status(404).json({
                success:false,
                message:'withdrawal already processed'
            })
        }
      withdrawal.status='approved'
      withdrawal.approvedBy=req.headers['x-user-id']
      withdrawal.approvedAt = new Date();
    
      await withdrawal.save()
      await publishEvent(
        'withdrawal_approved',
        {
            withdrawalId:withdrawal._id,
            userId:withdrawal.userId,
            amount:withdrawal.amount

        }
      )
return  res.status(200).json({
            success:true,
            message:   'Withdrawal approved successfully',
             withdrawal
            
        })
    } catch (error) {
         return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}


const withdrawalReject = async(req,res)=>{
    try {
          const {id} = req.params
          const {reason} = req.body
        const withdrawal = await Withdrawal.findById(id)
          if(!withdrawal){
            return res.status(404).json({
                success:false,
                message:'withdrawal not found'
            })
        }
         if(withdrawal.status!=='pending'){
             return res.status(404).json({
                success:false,
                message:'withdrawal already processed'
            })
        }
   const wallet = await Wallet.findOne({
        userId: withdrawal.userId
      });

      wallet.cashBalance+= withdrawal.amount
      await wallet.save()
      withdrawal.status = 'rejected'
      withdrawal.rejectedAt() = new Date();
       await withdrawal.save();

       await Transactions.create({
        userId:withdrawal.userId,
        type:'withdrawal_refund',
        amount:withdrawal.amount,
        description:'Withdrawal rejected and refunded'
       })

       await publishEvent(
        'withdrawal_rejected',
        {
             
            withdrawalId:withdrawal._id,
            userId:withdrawal.userId,
            amount:withdrawal.amount,
            reason: reason||'rejected'
        
        }
       )
return  res.status(200).json({
            success:true,
            message:   'Withdrawal rejected and refunded',
             
            
        })

    } catch (error) {
         return res.status(500).json({
        success:false,
        message:error.message
       })
    }
}

const testing = async(req,res)=>{
    console.log('its test')
}

module.exports={
    getAllWallet,getAlllWalletDetails,creditCoins,
    debitCoins,withdrawalsApprove,withdrawalReject,ALLwithdrawals,testing
}