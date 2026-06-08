const Wallet = require('../models/Wallet');
const Withdrawal = require('../models/Withdrawal')
const Transcation = require('../models/Transactions')
const publishEvent = require('../service/eventProducer')
const {adminSetting}  = require('../service/settingService')


const convertCoins = async(req,res)=>{
    try {
           const userId =req.headers['x-user-id'];
           const setting = await adminSetting()
           const miniconversion = setting.minimumConversionCoins
             const rate = setting.coinsPerRupee
        const {coins} = req.body;
        if(coins<miniconversion){
            return res.status(400).json({
                success:false,
                message:'Minimum 1000 coins required'
            })
        }
     
     
        const wallet = await Wallet.findOne({userId})
        if(!wallet){
            return res.status(404).json({
            success:false,
            message:'wallet not found'
            })
        }

        if(wallet.coinBalance<coins){
            return res.status(400).json({
                success:false,
                message:'Insufficient coins'
            })
        }
        const cash = coins/rate
        wallet.coinBalance-=coins
        wallet.cashBalance+=cash
        await wallet.save();
        await publishEvent(
           'coins_converted',{
            cash,
            userId,
            coins
           }

        )
     return res.status(200).json({
            success:true,
         convertCoins:coins,
         cashAdded:cash,
         wallet
        })
    } catch (error) {
        return  res.status(500).json({
            success:false,
            message:error.message
          })
    }
}





const getWallet = async(req,res)=>{
    try {
         const userId =req.headers['x-user-id'];
        const wallet = await Wallet.findOne({
            userId
        })
        if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet not found'
            })
        }
      return  res.status(200).json({
            success:true,
            message:wallet
        })
        
    } catch (error) {
       return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const withdraw = async(req,res)=>{
    try {
           const userId =req.headers['x-user-id'];
        const {amount,method,upiId} = req.body
       const setting = await adminSetting()
       const miniwithdaw = setting.minimumWithdrawal
      
      //mini 100
      if(amount <miniwithdaw){
          return res.status(400).json({
                success:false,
                message:'Minimum withdrawal ₹100'
            })
      }
      const wallet = await Wallet.findOne({userId})
       if(!wallet){
            return res.status(404).json({
                success:false,
                message:'wallet not found'
            })
        }
           if(wallet.cashBalance<amount){
            return res.status(400).json({
                success:false,
                message:'Insufficient balance'
            })
        }

        wallet.cashBalance -= amount
        wallet.pendingWithdrawal += amount
        //wallet.totalWithdrawnAmount += amount
        await wallet.save()
        const withdraw = await Withdrawal.create({
            userId,
            amount,
            method,
            upiId
        })
        await Transcation.create({
            userId,
            type:'withdrawal',
            amount,
            description:'withdrawal request'
        })
       return  res.status(201).json({
            success:true,
            message:'withdrawal request submitted',
            withdraw
        })


    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports={
    getWallet,
    convertCoins,withdraw
}