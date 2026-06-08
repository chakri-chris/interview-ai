const express = require('express');
const router = express.Router();
const userCtrl = require('../controller.js/userCtrl.js');
const authMiddleware = require('../middlewares/authMiddleware.js');

router.post('/register', userCtrl.register);
router.post('/login', userCtrl.login);
router.get('/logout', userCtrl.logout);
router.get('/me', authMiddleware, userCtrl.getMe);

module.exports = router;