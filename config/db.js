const mysql = require("mysql2");

const sslEnabled = String(process.env.DB_SSL || "").toLowerCase() === "true";

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "manager",
    database: process.env.DB_NAME || "hotel_db",
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 5),
    enableKeepAlive: true,
    ssl: sslEnabled ? { rejectUnauthorized: false } : undefined
});

db.getConnection((error, connection) => {
    if (error) {
        console.error("MySQL connection failed:", error.message);
    } else {
        console.log("MySQL connection established.");
        connection.release();
    }
});

module.exports = db;
