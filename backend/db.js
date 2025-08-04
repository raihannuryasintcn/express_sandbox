import Database from "better-sqlite3"

const db_name = "tasks.db"

const db = new Database(`backend/${db_name}`)

db.prepare(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            due_date DATE DEFAULT NULL,
            is_completed BOOLEAN DEFAULT FALSE,
            priority TEXT DEFAULT "low" NOT NULL
            );
    `).run();

setTimeout(()=>console.log(`Database connected: ${db_name}`),1000)

export default db

