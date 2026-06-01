const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createGpaEntry,
  getGpaEntries,
  getGpaSummary,
  updateGpaEntry,
  deleteGpaEntry,
} = require('../controllers/gpaController');

const router = express.Router();

router.use(authMiddleware);
router.get('/summary', getGpaSummary);
router.route('/').post(createGpaEntry).get(getGpaEntries);
router.route('/:id').put(updateGpaEntry).delete(deleteGpaEntry);

module.exports = router;
