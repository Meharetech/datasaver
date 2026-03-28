const express = require('express');
const router = express.Router();
const { getConfig, updateConfig } = require('../controllers/configController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, getConfig);
router.put('/', authMiddleware, adminMiddleware, updateConfig);

module.exports = router;
