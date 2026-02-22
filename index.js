const express = require("express");
const cors = require("cors");
const { producer } = require("./Kafka/index");
const { connectRedis, redisClient } = require("./Redis/index");
const { db } = require("./MySql2/index");
const connectMongoDB = require("./MongoDb/index");
const Notes = require("./MongoDb/Model/notes");

connectMongoDB();
connectRedis();


const app = express();

app.use(express.json());

app.use(cors({
    methods: ["GET", "POST", "PUT", "PATCH", "HEAD"],
    origin: "*",
    allowedHeaders: ["Content-Type"]
}));

app.use((err, req, res, next) => {
    console.log(err);
    next();
})


app.get("/getContent", async (req, res) => {
    const { id } = req.query;

    const cacheKey = `notes:${id}`;

    const cached = await redisClient.get(cacheKey);
    if (cached) {
        return res.json(JSON.parse(cached));
    }

    const [rows] = await db.execute(
        "SELECT * FROM notes WHERE user_id = ?",
        [id]
    );

    await redisClient.set(cacheKey, JSON.stringify(rows), {
        EX: 60,
    });
    res.json(rows);
});

app.get("/getContentMongo", async (req, res) => {
    const { id } = req.query;

    const cacheKey = `notes:mongo:${id}`;

    const cached = await redisClient.get(cacheKey);
    if (cached) {
        return res.json(JSON.parse(cached));
    }
    
    const rows = await Notes.find( {user_id: { $eq: id }}
    );

    await redisClient.set(cacheKey, JSON.stringify(rows), {
        EX: 60,
    });
    res.json(rows);
});

app.get("/getContent/:id", async (req, res) => {
    const { id } = req.params;
        await producer.send({
        topic: "read-note",
        messages: [
        { value: JSON.stringify({ userId : id }) },
        ],
    });
    res.json(rows);
});

app.post("/addContent", async (req, res) => {
    const { userId, title, content } = req.body;

    await producer.send({
        topic: "create-note",
        messages: [
        { value: JSON.stringify({ userId, title, content }) },
        ],
    });
    res.json({status: "Queue"});
});

app.post("/addContentMongo", async (req, res) => {
    const { userId, title, content } = req.body;

    await producer.send({
        topic: "create-note-mongo",
        messages: [
        { value: JSON.stringify({ userId, title, content }) },
        ],
    });
    res.json({status: "Queue"});
});

app.listen(3000, () => "Kafka Redis running......");