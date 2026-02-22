const redis = require('redis');

const redisClient = redis.createClient({
    url: "redis://localhost:6379",
});

const connectRedis = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
    console.log("Redis Connected....");
};


module.exports = { redisClient, connectRedis };
