import express from "express";
import cors from "cors"
// import tasks from "./tasks.js";
import db from "./db.js"

const server = express();

server.use(cors())

// server.get("/v1/tasks", (req, res) => {
//   res.json(tasks);
// });

server.get("/v2/tasks", (req, res) => {
  const tasksFromDb = db.prepare("SELECT * FROM tasks").all();
  res.json(tasksFromDb)
})

const PORT = 3000;  

server.listen(PORT, setTimeout(() => {
  console.log("server running on port http://localhost:" + PORT +"/tasks")}, 1000)
);
  