const mongoose = require('mongoose')
const withdrawalSchema = new mongoose.Schema({
 userId:{
        type:String,
        required:true
    },
    amount:{
type:Number,
required:true
    },
    method:{
type:String,
enum:['upi','bank'],
required:true
    },
    status:{
     type:String,
     enum:[
        'pending',
        'approved',
        'rejected'
     ],
     default:'pending'
    },
    upiId:{
 type:String,
    },
    processedAt:{
        type:String,
        
    },
    approvedAt:{
        type:Date,
    },
    approvedBy:{
         type:String,
    },
    rejectedAt:{
      type:Date
    }


},{
    timestamps:true
})

module.exports=mongoose.model('withdrawal',withdrawalSchema)