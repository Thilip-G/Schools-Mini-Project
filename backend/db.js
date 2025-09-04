import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",                
  password: "NewPassword123!", 
  database: "schools_db",
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.stack);
    return;
  }
  console.log("✅ Connected to MySQL Database");
});

export default db;
