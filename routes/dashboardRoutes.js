const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { dashboard } = require('../controllers/dashboardController');

const router = express.Router();

router.use(authMiddleware);
router.get('/', dashboard);

module.exports = router;