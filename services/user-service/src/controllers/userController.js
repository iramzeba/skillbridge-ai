const UserProfile = require('../models/UserProfile');
const calculateXp = require('../utils/calculateLevel')

//Create profile

const createProfile = async(req,res)=>{
    try {
           const userId =req.headers['x-user-id'];
        const {

            name,
            email
        } = req.body;
   console.log(userId,'userId')
        const existingUser = await UserProfile.findOne({userId});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:'profile already created'
            })
        }
        const profile = await UserProfile.create({
            userId,
            name,
            email
        })
      return  res.status(201).json({
            success:true,
            profile
        })
    } catch (error) {
      return  res.status(500).json({
            success:false,
            message:error.message
            
        })
    }
}

const getProfile = async(req,res)=>{
    try {
          const userId =req.headers['x-user-id'];
        const profile = await UserProfile.findOne({
            userId
        })
       if(!profile){
        return res.status(404).json({
          success:false,
          message:'profile not found'
        })
    }
      return  res.status(200).json({
            success:true,
            profile
        })
    }

     catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
            
        })
    }
}


//XP
const addXp =async(req,res)=>{
try{

    const { xp} = req.body;
    const profile = await UserProfile.findOne({userId:req.params.userId})
     if(!profile){
     return res.status(400).json({
        success:false,
        message:'profile not found'
     })
    }
     profile.xp += xp
     profile.level = calculateXp(profile.xp)
profile.save()
     
return res.status(200).json({
    success:true,
    profile
})


}catch(error){
 return res.status(500).json({
    success:false,
    message:error.message
 })
}
}

module.exports={
    createProfile,
    getProfile,
    addXp
}