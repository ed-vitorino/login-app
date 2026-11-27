const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'users.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

function hasRootPassword() {
  const row = db.prepare("SELECT value FROM settings WHERE key = 'root_password_set'").get();
  return row && row.value === "1";
}

function markRootPasswordSet() {
  db.prepare(
    "INSERT INTO settings (key, value) VALUES ('root_password_set', '1') "
    +
    "ON CONFLICT(key) DO UPDATE SET value = '1'"
  ).run();
}


module.exports = { db, hasRootPassword, markRootPasswordSet };