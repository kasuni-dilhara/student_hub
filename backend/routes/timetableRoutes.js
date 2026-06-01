const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createTimetableEntry,
  getTimetableEntries,
  updateTimetableEntry,
  deleteTimetableEntry,
} = require('../controllers/timetableController');

const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createTimetableEntry).get(getTimetableEntries);
router.route('/:id').put(updateTimetableEntry).delete(deleteTimetableEntry);

module.exports = router;
