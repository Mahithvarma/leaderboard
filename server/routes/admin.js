const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/login', adminController.login);

router.get('/verify', adminController.verify);

router.post('/init', adminController.init);

module.exports = router;
