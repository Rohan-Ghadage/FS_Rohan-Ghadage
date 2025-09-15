const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST a new user's location and destination
router.post('/', async (req, res) => {
    try {
        const { username, location, destination } = req.body;
        const newUser = new User({ username, location, destination });
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET all users (for displaying on the map)
router.get('/', async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;