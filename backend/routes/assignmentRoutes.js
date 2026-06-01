const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createAssignment,
  getAssignments,
  updateAssignment,
  deleteAssignment,
} = require('../controllers/assignmentController');

const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createAssignment).get(getAssignments);
router.route('/:id').put(updateAssignment).delete(deleteAssignment);

module.exports = router;
