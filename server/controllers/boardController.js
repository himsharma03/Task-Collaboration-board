const Board = require('../models/Board');


const getBoards = async (req, res) => {
  try {
    const boards = await Board.find();
    res.status(200).json(boards);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch boards', error: err.message });
  }
};

const createBoard = async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const newBoard = new Board({ title });
    await newBoard.save();
    res.status(201).json(newBoard);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create board', error: err.message });
  }
};

module.exports = {
  getBoards,
  createBoard,
};
