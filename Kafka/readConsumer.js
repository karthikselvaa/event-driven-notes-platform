const { consumer } = require("./index");
const { redisClient } = require("./../Redis/index");
const { db } = require("./../MySql2/index");

async function readConsumer() {
    await consumer.subscribe({ topic: "read-note" });

    await consumer.run({
        eachMessage: async ({ message }) => {
            console.log("Read Consumer Called...");
            const data = JSON.parse(message.value.toString());

            const cacheKey = `notes:${data.userId}`;

            const cached = await redisClient.get(cacheKey);
            if (cached) {
                return JSON.parse(cached);
            }

            const [rows] = await db.execute(
                "SELECT * FROM notes WHERE user_id = ?",
                [userId]
            );

            await redisClient.set(cacheKey, JSON.stringify(rows), {
                EX: 60,
            });
            return rows;
        },
    });
}

module.exports = readConsumer;