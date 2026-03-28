const express = require('express');
const router = express.Router();
const { createActivity, getActivities, getStats } = require('../controllers/activityController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, createActivity);
router.get('/', authMiddleware, getActivities);
router.get('/stats', authMiddleware, adminMiddleware, getStats);

module.exports = router;
