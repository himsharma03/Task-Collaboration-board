const Task = require('../models/Task');


const getTasksByBoard = async (req, res) => {
  try {
    const { boardId } = req.params;
    const tasks = await Task.find({ boardId });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
};

const createTask = async (req, res) => {

  const { boardId, title, description } = req.body;
   console.log('REQ.BODY:', req.body);
  
  if (!boardId || !title) {
    return res.status(400).json({ message: 'Board ID and title are required' });
  }

  try {
    const newTask = new Task({ boardId, title, description });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create task', error: err.message });
  }
};

module.exports = {
  getTasksByBoard,
  createTask,
};

