const {Kafka} = require('kafkajs')

const kafka = new Kafka({
    clientId:'wallet-service',
    brokers:['localhost:9092']
    
})

const consumer = kafka.consumer({
groupId:'wallet_group'
})
const connectConsumer = async()=>{
await consumer.connect()
console.log('kafka consumer conncted');
}

const producer = kafka.producer()
const connectProducer = async()=>{
    await producer.connect()
} 

module.exports={
consumer,
connectConsumer,
producer,
connectProducer

}