const mongoose = require('mongoose');

const connectDB  = async()=>{
    try {
       
    
    const conn =   await mongoose.connect(
        process.env.MONGO_URI,
{
      //connection pool setting
        maxPoolSize:10,
        minPoolSize:5,
          serverSelectionTimeoutMS:5000,
          socketTimeoutMS:45000
}
    );
    console.log(`mogoDB connected: ${conn.connection.host}`);

}
catch (error) {
        console.error('connection error',error.message);
        process.exit(1)
    }

}
//connection event
mongoose.connection.on(
    'connected',
    ()=>{
        console.log('mongodb connection establish');
    }
)

mongoose.connection.on(
    'error',
    (err)=>{
console.error('mongodb error',err);
    }
)

mongoose.connection.on(
    'disconnected',
    ()=>{
        console.log('mongodb disconnected');
    }
)

//shutdown
process.on('SIGINT',async()=>{
    await mongoose.connection.close()
    console.log('mongodb connection lost');
    process.exit(0)
})

module.exports=connectDB