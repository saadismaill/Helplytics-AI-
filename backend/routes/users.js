const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get Leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const users = await User.find().sort({ trustScore: -1, contributions: -1 }).limit(10).select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

// Get User Profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
