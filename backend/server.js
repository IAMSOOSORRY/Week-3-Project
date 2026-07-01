const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory tasks
let tasks = [
  { id: 1, title: "Learn Frontend development" },
  { id: 2, title: "Learn Backend integration" }
];

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 Backend is running successfully!");
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Add new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      error: "Task title is required"
    });
  }

  const newTask = {
    id: Date.now(),
    title
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== taskId);

  res.json({
    message: "Task deleted successfully"
  });
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});
