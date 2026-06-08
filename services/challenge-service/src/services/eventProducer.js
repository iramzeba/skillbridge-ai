const {producer} =require('../config/kafka');


const publishEvent = async( topic,data)=>{
   try {
    await producer.send({
        topic,
        messages:[
       {
        value:JSON.stringify(data)
       }
        ]
    })
    console.log(`Event published to ${topic}`)
   } catch (error) {
    console.error('Kafka Publish Error', error.message)
   }
}

module.exports = publishEvent