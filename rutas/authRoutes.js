const express = require('express');
const router = express.Router();
const authController = require('../controladores/authController');

const protegerRuta = require('../middlewares/authMiddleware');

router.post('/registro', authController.registro);
router.post('/login', authController.login);

module.exports = router; 