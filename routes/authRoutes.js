const express = require('express');
const router = express.Router();
const { login, logout, checkAuth } = require('../controllers/authController');
const { loginLimiter } = require('../middleware/auth');

router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.get('/check-auth', checkAuth);

module.exports = router;
