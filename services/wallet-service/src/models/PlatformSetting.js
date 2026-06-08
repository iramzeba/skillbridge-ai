const mongoos = require('mongoose');
const platformSettingSchema = new mongoos.Schema({
    coinsPerRupee:{
        type:Number,
        required:true,
        unique:true
    },
    minimumWithdrawal:{
        type:Number,
        required:true,
        unique:true
    },

        minimumConversionCoins:{
        type:Number,
        required:true,
        unique:true
    },
        referralRewardCoins:{
        type:Number,
        required:true,
        unique:true
    },
        dailyLoginRewardCoins:{
        type:Number,
        required:true,
        unique:true
    },


    description:{
        type:String
    }
},{
    timestamps:true
})
module.exports = mongoos.model('PlatformSetting',platformSettingSchema)


