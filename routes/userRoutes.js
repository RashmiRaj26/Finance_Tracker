const express = require('express');
const router = express.Router();

const { registerController, loginController } = require('../controllers/userController');

// Register a new user
router.post('/register', registerController);

// Login an existing user
router.post('/login', loginController);

module.exports = router;
