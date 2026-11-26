
const express = require('express');

const authController = require('../controllers/auth.controller.cjs');

const router = express.Router();

// Endpoint untuk login pengguna
router.post('/login', authController.login);

module.exports = router;
