const mongoose = require('mongoose')
const rewardSchema = new mongoose.Schema({
    level:{
        type:String,
        required:true,
         enum: ['easy', 'medium', 'hard']
    },

   xp: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  coins: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  }

        
},{
    timestamps:true
})

module.exports=mongoose.model('reward',rewardSchema)