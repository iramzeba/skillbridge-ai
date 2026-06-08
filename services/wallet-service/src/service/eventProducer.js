const {producer} = require('../config/kafka')


const publishEvent = async(topic,data)=>{
try {
    await producer.send({
        topic,
        messages:[
            {
                value:JSON.stringify(data)
            }
        ]
    })
    console.log(`publish event ${topic}`)
} catch (error) {
    console.error(error.messages)
}
}

module.exports =publishEvent