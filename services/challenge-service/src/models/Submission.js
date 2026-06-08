const mongoose = require('mongoose');
const submissionSchema = new mongoose.Schema({
userId:{
    type:String
},
challengeId:{
    type:String
},
status:{
    type:String,
    default:'completed'
},



},{
    timestamps:true
})
submissionSchema.index(
    {
        userId:1,
        challengeId:1
    },{
        unique:true
    }
)
module.exports=mongoose.model('submission',submissionSchema)