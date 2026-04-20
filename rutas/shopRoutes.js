const express = require('express');
const router = express.Router();
const shopController = require('../controladores/shopController');

router.post('/checkout', shopController.procesarPedido);

module.exports = router;