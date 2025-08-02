// 1. Import express
const express = require('express');

// 2. Create a router object using express.Router()
const router = express.Router();

// 3. Import the signup and login functions from the controller
const { signup, login } = require('../controllers/authController');

//  New imports
const authMiddleware = require('../middleware/authMiddleware');
const Intern = require('../models/Intern');

// 4. Define POST route for signup
router.post('/signup', signup);

// 5. Define POST route for login
router.post('/login', login);

// ✅ 6. GET route to get logged-in intern info
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await Intern.findById(req.user.id).select("-password"); // Exclude password
    res.json({ intern: user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 7. Export the router to use in server.js
module.exports = router;
