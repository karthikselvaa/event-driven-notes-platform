const mySql2 = require("mysql2/promise");

const db = mySql2.createPool({
    host: "localhost",
    user: "root",
    database: "notes",
    password: "admin"
});

module.exports = {db};
