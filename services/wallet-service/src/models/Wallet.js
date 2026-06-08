const mongoose = require('mongoose')
const walletSchema = new mongoose.Schema({
    userId:{
        type:String
    },
    coinBalance:{
      type:Number
    },
    cashBalance:{
      type:Number
    },
    totalEarnedCoins:{
         type:Number
    },
    totalWithdrawnAmount:{
 type:Number
    },
    totalConvertedCoins:{
       type:Number
    },
    pendingWithdrawal:{
       type:Number
    },
    reason:{
      type:String
    }

},{
    timestamps:true
})

module.exports=mongoose.model('wallet',walletSchema)