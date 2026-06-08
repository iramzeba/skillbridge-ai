const {adminSetting} = require('../service/settingService')
const {redisClient} = require('../config/redis')

const createSetting = async(req,res)=>{
    try {
     const {coinsPerRupee,minimumWithdrawal,
    minimumConversionCoins,
    referralRewardCoins,
    dailyLoginRewardCoins
    } = req.body
    const settingExist = await Setting.findOne()
    if(settingExist){
  return res.status(400).json({
                success:false,
                message:'setting already exist'
            })
    }

    const settings = await Setting.create({
        coinsPerRupee
        ,minimumWithdrawal,
    minimumConversionCoins,
    referralRewardCoins,
    dailyLoginRewardCoins
    })
        return res.status(201).json({
            success:true,
            message:   'settings created ',
        })
    } catch (error) {
          return res.status(500).json({
        success:false,
        message:error.message
       })
    }
}


const getSetting = async(req,res)=>{
    try {

const setting = await adminSetting()

          return res.status(200).json({
            success:true,
            setting
        })
        
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}


const updateSetting = async(req,res)=>{
    try{
             const {coinsPerRupee,minimumWithdrawal,
    minimumConversionCoins,
    referralRewardCoins,
    dailyLoginRewardCoins
    } = req.body

 const setting = await Setting.findOne()
    if(!setting){
  return res.status(400).json({
                success:false,
                message:'setting not exist'
            })
    }
const updatefields = {}
updatefields.coinsPerRupee = coinsPerRupee
updatefields.minimumWithdrawal = minimumWithdrawal
updatefields.minimumConversionCoins = minimumConversionCoins
updatefields.referralRewardCoins = referralRewardCoins
updatefields.dailyLoginRewardCoins = dailyLoginRewardCoins

const data = await Setting.findOneAndUpdate({_id:setting._id},{$set:updatefields},
  {new:true}
    )
await redisClient.del('platform_settings')
 return  res.status(200).json({
            success:true,
           data
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports = {
    createSetting,getSetting,updateSetting
}