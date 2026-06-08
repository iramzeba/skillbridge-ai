const mongoose = require('mongoose')
const challengeSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    category:{
         type:String
    },
    xpReward:{
        type:Number
    },
    coinReward:{
        type:Number
    },
    difficulty:{
        type:String,
        enum:[
         'easy',
         'medium',
         'hard'
        ]
    }
},{
    timestamps:true
})

module.exports=mongoose.model('challenge',challengeSchema)