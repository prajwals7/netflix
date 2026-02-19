const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
        rejectUnauthorized: false
    }
});

pool.query("SELECT id, name, email, phone, created_at FROM users", (err, results) => {
    if (err) {
        console.error("Error querying database:", err.message);
    } else {
        console.log("Registered Users in Database:");
        console.table(results);
    }
    pool.end();
});
