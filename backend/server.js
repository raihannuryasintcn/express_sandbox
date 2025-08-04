import express from "express";
import cors from "cors"
import tasks from "./tasks.js";
import db from "./db.js"

const server = express();

server.use(cors())

server.get("/v1/tasks", (req, res) => {
  res.json(tasks);
});

server.get("/v2/tasks", (req, res) => {
  const tasksFromDb = db.prepare("SELECT * FROM tasks").all();
  res.json(tasksFromDb)
})

server.use(express.json());
server.post("/v2/tasks", (req, res) => {

  const { title, raw_completed } = req.body;

  const is_completed = typeof raw_completed === "boolean" ? (raw_completed ? 1 : 0) : 0

  if(!title){
    return res.status(400).json({error : "Title is required"})
  }

  const stmt = db.prepare("INSERT INTO tasks (title, is_completed) VALUES (?,?)")
  const info = stmt.run(title, is_completed);

  const newTask = db.prepare("SELECT * FROM tasks where id = ?").get(info.lastInsertRowid);
  res.status(201).json(newTask);

})

const PORT = 3000;  

server.listen(PORT, setTimeout(() => {
  console.log("server running on port http://localhost:" + PORT +"/tasks")}, 500)
);
  