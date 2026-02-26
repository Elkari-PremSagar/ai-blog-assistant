const sqlite3 = require("sqlite3").verbose();

// create or open database file
const db = new sqlite3.Database("./blog.db", (err) => {
  if (err) {
    console.error("Database opening error:", err);
  } else {
    console.log("Connected to SQLite database");
  }
});

// create blogs table
db.run(`
CREATE TABLE IF NOT EXISTS blogs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  content TEXT,
  author TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

module.exports = db;
