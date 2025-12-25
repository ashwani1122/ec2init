
const express = require("express");
const app = express();

app.use(express.json());

let todos = [];
let id = 1;

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/todoId",(req,res)=>{
    const ids = [];
    if(todos.length){
        todos.forEach((todo)=>{
            ids.push(todo.id);
        });
        res.json(ids);
    }
})

app.get("/todo/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
});

// Add a todo
app.post("/todos", (req, res) => {
  const todo = {
    id: id++,
    title: req.body.title,
    completed: false
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// Update todo
app.put("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });

  todo.completed = req.body.completed;
  res.json(todo);
});

// Delete todo
app.delete("/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ message: "Todo deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
