// db.js - MySQL Database Connection (Reusable)

const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "db17012005",      // your MySQL password
    database: "exp5db" // change per experiment
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL Database!");
});

module.exports = db;
