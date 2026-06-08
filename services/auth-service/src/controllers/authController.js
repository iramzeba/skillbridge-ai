const User = require('../models/User')
const bcrypt =require('bcryptjs')
const generateToken = require('../middleware/authMiddleware')

const register = async(req,res)=>{
    try {
const {
    name,
    email,
    password
} = req.body;

const existinguser = await User.findOne({email});
if(existinguser){
    return res.status(400).json({
        success:false,
        message:'User already exists'
    })
}
const hashBycryptPassword = await bcrypt.hash(password,10)
const user = await User.create({
    name,
    email,
    password:hashBycryptPassword
})

const token = generateToken(user);
res.status(200).json({
    success:true,
    message:'created',
    token,
    user
})

        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


const login = async(req,res)=>{
   
    try{
       
const {
    email,
    password
} = req.body;

const findUser =  await User.findOne({email});
if(!findUser){
   return res.status(400).json({
        success:false,
        message:'Invalid credentials'
    })
}
const isMatch = await bcrypt.compare(password,findUser.password)
if(!isMatch){
   return res.status(400).json({
        success:false,
        message:'Invalid credentials'
    })
}
const token = generateToken(findUser)
res.status(200).json({
    success:true,
    token,
   id: findUser._id,
   role:findUser.role,
   email:findUser.email,
   name:findUser.name
})
    }catch(error){
 res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports={
    register,
    login
}