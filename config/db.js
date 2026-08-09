const mysql = require("mysql2");

const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "manager",
    database: process.env.DB_NAME || "hotel_db",
    port: Number(process.env.DB_PORT || 3306)
});

db.connect((error) => {
    if (error) {
        console.error("MySQL connection failed:", error.message);
    } else {
        console.log("MySQL connection established.");
    }
});

module.exports = db;
