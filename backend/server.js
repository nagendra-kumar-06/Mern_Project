const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors')

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/todo_database')
  .then(() => console.log("Connected"))
  .catch(() => console.log('Not Connected'));

const todoschema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true }
});

const todoModel = mongoose.model('task', todoschema);

// Create
app.post('/todo', async (req, res) => {
  const { title, description } = req.body;
  try {
    const newtodo = new todoModel({ title, description });
    await newtodo.save();
    res.status(201).json(newtodo);
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Read
app.get('/todo', async (req, res) => {
  try {
    const todo = await todoModel.find();
    res.json(todo);
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Update
app.put('/todo/:id', async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;
    const u_todo = await todoModel.findByIdAndUpdate(id, { title, description }, { new: true });
    if (u_todo) {
      res.json(u_todo);
    } else {
      res.status(404).json({ message: "Todo not found" });
    }
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Delete
app.delete('/todo/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await todoModel.findByIdAndDelete(id);
    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

const port = 3000;
app.listen(port, () => {
  console.log("port : " + port);
});