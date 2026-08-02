import express from "express";

const app = express();

app.use(express.json());

// Dummy Data
let todos = [
  {
    id: 1,
    title: "Learn Node.js",
    completed: true,
    priority: "High",
  },
  {
    id: 2,
    title: "Deploy app on AWS EC2",
    completed: false,
    priority: "Medium",
  },
  {
    id: 3,
    title: "Build IMS project",
    completed: false,
    priority: "High",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Todo API 🚀",
    endpoints: [
      "GET /todos",
      "GET /todos/:id",
      "POST /todos",
      "PUT /todos/:id",
      "DELETE /todos/:id",
      "GET /health",
    ],
  });
});

// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date(),
  });
});

// Get All Todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// Get Todo By Id
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
});

// Create Todo
app.post("/todos", (req, res) => {
  const { title, priority } = req.body;

  const newTodo = {
    id: Date.now(),
    title,
    priority: priority || "Low",
    completed: false,
  };

  todos.push(newTodo);

  res.status(201).json({
    message: "Todo created",
    todo: newTodo,
  });
});

// Update Todo
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todo.title = req.body.title ?? todo.title;
  todo.priority = req.body.priority ?? todo.priority;
  todo.completed = req.body.completed ?? todo.completed;

  res.json({
    message: "Todo updated",
    todo,
  });
});

// Delete Todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  const exists = todos.some((t) => t.id === id);

  if (!exists) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todos = todos.filter((t) => t.id !== id);

  res.json({
    message: "Todo deleted",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
