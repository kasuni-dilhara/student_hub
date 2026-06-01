const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');

const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createNote).get(getNotes);
router.route('/:id').put(updateNote).delete(deleteNote);

module.exports = router;
