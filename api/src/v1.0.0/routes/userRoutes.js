const express = require('express');
const router = express.Router();
const { registerUser, login, getUsers } = require('../controller/userController');

// POST /api/v1/register - Register a new user
router.post('/register', registerUser);

// POST /api/v1/login - User login
router.post('/login', login);

// GET /api/v1/users - Fetch all users
router.get('/users', getUsers);

module.exports = router;