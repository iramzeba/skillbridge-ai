const {Kafka} = require('kafkajs')
const kafka = new Kafka({
    clientId:'user-service',
    brokers:['localhost:9092']
})

const consumer = kafka.consumer({
    groupId:'user-group'
})

const connectConsumer = async()=>{
   await consumer.connect()
   console.log('Kafka consumer connected');
}

module.exports={
    consumer,
    connectConsumer
}
