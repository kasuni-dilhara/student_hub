const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createTask).get(getTasks);
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;
