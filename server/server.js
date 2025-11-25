const express = require("express");
const cors = require("cors");

const app = express();

// CORS FIX
app.use(cors({
  origin: "*",         // Cho phép mọi origin, kể cả origin=null
  methods: ["POST"],   // Dùng POST cho MCP tools
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

let todos = [];
let id = 1;

// CREATE
app.post("/tools/todo_create", (req, res) => {
  const { text } = req.body;
  const todo = { id: id++, text };
  todos.push(todo);
  res.json(todo);
});

// LIST
app.post("/tools/todo_list", (req, res) => {
  res.json(todos);
});

// UPDATE
app.post("/tools/todo_update", (req, res) => {
  const { id, text } = req.body;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.json({ error: "Not found" });
  todo.text = text;
  res.json(todo);
});

// DELETE
app.post("/tools/todo_delete", (req, res) => {
  const { id } = req.body;
  todos = todos.filter((t) => t.id !== id);
  res.json({ success: true });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("HTTP API server running on port", PORT);
});
