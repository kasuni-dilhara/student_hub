const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
  listUsers,
  disableUser,
  deleteUser,
  stats,
} = require('../controllers/adminController');

const router = express.Router();

router.use(authMiddleware, roleMiddleware('admin'));
router.get('/users', listUsers);
router.get('/stats', stats);
router.patch('/users/:id/disable', disableUser);
router.delete('/users/:id', deleteUser);

module.exports = router;