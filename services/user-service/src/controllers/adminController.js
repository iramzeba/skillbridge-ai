const User = require('../models/UserProfile');

const getAllUsers = async(req,res)=>{
  
    try {
        const profile = await User.find();
         if(!profile){
        return res.status(404).json({
          success:false,
          message:'profile not found'
        })
    
    }
         return res.status(200).json({
            success:true,
            users:profile
        })
    } catch (error) {
           return res.status(500).json({
            success:false,
            message:error.message
    })
}
}

const getUserDetails = async(req,res)=>{
    try {
         const profile = await User.find({userId:req.params.userId});
          if(!profile){
        return res.status(404).json({
          success:false,
          message:'profile not found'
        })
          }
           return res.status(200).json({
            success:true,
            users:profile
        })
        
    } catch (error) {
         return res.status(500).json({
            success:false,
            message:error.message
         })
    }
}

module.exports={
    getAllUsers,getUserDetails
}