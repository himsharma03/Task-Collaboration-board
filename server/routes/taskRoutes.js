const express = require('express');
const router = express.Router();

const { getTasksByBoard, createTask } = require('../controllers/taskController');

router.get('/:boardId', getTasksByBoard);
router.post('/', createTask);

module.exports = router;
