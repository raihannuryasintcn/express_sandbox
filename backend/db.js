import Database from "better-sqlite3"

const db = new Database('backend/tasks.db')

db.prepare(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            is_completed BOOLEAN DEFAULT FALSE
            );
    `).run();

console.log("Database connected: tasks.db");

export default db

