const mysql = require('mysql2/promise');

const host = process.env.MYSQL_HOST;
const port = parseInt(process.env.MYSQL_PORT || '4000');
const user = process.env.MYSQL_USER;
const password = process.env.MYSQL_PASSWORD;
const database = process.env.MYSQL_DATABASE;

async function test() {
  console.log("Connecting...");
  try {
    const conn = await mysql.createConnection({
      host,
      port,
      user,
      password,
      database,
      ssl: { rejectUnauthorized: false }
    });
    console.log("Connected successfully!");
    const [rows] = await conn.query("SHOW TABLES");
    console.log("Tables:", rows);
    await conn.end();
  } catch (err) {
    console.error("Connection failed:", err);
  }
}

test();
