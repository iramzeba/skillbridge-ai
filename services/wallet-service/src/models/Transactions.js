const mongoose = require('mongoose')
const transactionSchema = new mongoose.Schema({
 userId:{
        type:String
    },
    type:{
type:String
    },
    coins:{
type:Number
    },
    description:{
type:String
    },
    status:{
     type:String
    },
    eventId:{
        type:String,
        unique:true
    }


},{
    timestamps:true
})

module.exports=mongoose.model('transaction',transactionSchema)