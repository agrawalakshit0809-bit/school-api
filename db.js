const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "mainline.proxy.rlwy.net",
  user: "root",
  password: "ZUyStFycfvARGXGNuPIpkNwCJFdxoFcV",  // 👈 THIS ONE
  database: "railway",
  port: 29879
});

db.connect((err) => {
  if (err) {
    console.error("DB Error:", err);
  } else {
    console.log("✅ Connected to Railway MySQL");
  }
});

module.exports = db;