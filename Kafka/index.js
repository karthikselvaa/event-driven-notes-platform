const { Kafka } = require("kafkajs");
const { redisClient } = require("./../Redis/index");
const { db } = require("./../MySql2/index");
const Notes = require("./../MongoDb/Model/notes");

const kafka = new Kafka({
  clientId: "notes-worker",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "notes-group" });
const mongoConsumer = kafka.consumer({ groupId: "notes-mongo-group" });

const connectConsumer = async ()  => {
    await consumer.connect();
    console.log("Consumer Connected....");
}

const connectMongoConsumer = async ()  => {
    await mongoConsumer.connect();
    console.log("Mongo Consumer Connected....");
}

const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
  console.log("Producer Connected....");
}

const writeConsumer = async () => {

  await consumer.run({
    eachMessage: async ({ message, topic }) => {
      console.log("Write consumer called...")
      const data = JSON.parse(message.value.toString());

      switch(topic) {
        case "create-note":
          await db.execute(
            "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)",
            [data.userId, data.title, data.content]
          );
          // Invalidate cache
          await redisClient.del(`notes:${data.userId}`);
          break;
      }
    },
  });
}

const writeMongoConsumer = async () => {
  await mongoConsumer.run({
    eachMessage: async ({ message, topic }) => {
      console.log("Write consumer called...")
      const data = JSON.parse(message.value.toString());

      switch(topic) {
        case "create-note-mongo":
          await Notes.create({user_id: data.userId, title: data.title, content: data.content});

          // Invalidate cache
          await redisClient.del(`notes:mongo:${data.userId}`);
          break;
      }
    },
  });
}


async function startKafka() {
  await connectProducer();    // ✅ producer after topics

  await connectConsumer();    // ✅ consumer after topics
  await connectMongoConsumer();

  await consumer.subscribe({ topic: "create-note" });
  await mongoConsumer.subscribe({ topic: "create-note-mongo" });

  await new Promise(res => setTimeout(res, 5000));

  await writeConsumer();
  await writeMongoConsumer();
}

startKafka().catch(console.error);


module.exports = { consumer, connectConsumer, producer, connectProducer, startKafka };