const {Kafka} = require('kafkajs')
const kafka =  new Kafka({
    clientId:'challenge-service',
    brokers: ['localhost:9092']
})

const producer = kafka.producer()
const connectProducer = async()=>{
await producer.connect()
console.log('Kafka producer connected')
}


module.exports={
    producer,
    connectProducer
}
