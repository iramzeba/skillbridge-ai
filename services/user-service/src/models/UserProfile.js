const mongoose = require('mongoose')

const userProfileSchema = new mongoose.Schema({
    userId:{
        type:String,
        required:true,
        unique:true
    },
    name:String,
    email:String,
    bio:{
        type:String,
        default:''
    },
    skills:[String],
xp:{
    type:Number,
    default:0
},
coins:{
    type:Number,
    default:0
},
level:{
    type:Number,
    default:1
},
streak:{
    type:Number,
    default:0
},
achivements:[String]


},{
    timestamps:true
})

module.exports=mongoose.model(
    'UserProfile',
    userProfileSchema
)