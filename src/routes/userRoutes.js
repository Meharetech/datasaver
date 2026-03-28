const express = require('express');
const router = express.Router();
const { getCoaches, addCoach, changeCoachPassword, deleteCoach, toggleCoachStatus } = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/coaches', authMiddleware, adminMiddleware, getCoaches);
router.post('/coaches', authMiddleware, adminMiddleware, addCoach);
router.put('/coaches/change-password/:id', authMiddleware, adminMiddleware, changeCoachPassword);
router.delete('/coaches/:id', authMiddleware, adminMiddleware, deleteCoach);
router.patch('/coaches/toggle/:id', authMiddleware, adminMiddleware, toggleCoachStatus);

module.exports = router;
