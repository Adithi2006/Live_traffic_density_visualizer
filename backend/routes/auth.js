const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development_only';

// In-memory user store as fallback when MongoDB is unavailable
const inMemoryUsers = [];

// Check if MongoDB is connected
function isMongoConnected() {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch {
    return false;
  }
}

// Register User
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    if (isMongoConnected()) {
      // Use MongoDB
      const User = require('../models/User');
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ message: 'User already exists' });
      user = new User({ name, email, password });
      await user.save();
      const payload = { user: { id: user.id } };
      jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
      });
    } else {
      // In-memory fallback
      const existing = inMemoryUsers.find(u => u.email === email);
      if (existing) return res.status(400).json({ message: 'User already exists' });

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = { id: `user_${Date.now()}`, name, email, password: hashedPassword };
      inMemoryUsers.push(newUser);

      const payload = { user: { id: newUser.id } };
      jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email } });
      });
    }
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    if (isMongoConnected()) {
      const User = require('../models/User');
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: 'Invalid Credentials' });
      const isMatch = await user.comparePassword(password);
      if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' });
      const payload = { user: { id: user.id } };
      jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
      });
    } else {
      // In-memory fallback
      const user = inMemoryUsers.find(u => u.email === email);
      if (!user) return res.status(400).json({ message: 'Invalid Credentials' });
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' });
      const payload = { user: { id: user.id } };
      jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
      });
    }
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get User Profile
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded.user.id;

    if (isMongoConnected()) {
      const User = require('../models/User');
      const user = await User.findById(userId).select('-password');
      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json(user);
    } else {
      const user = inMemoryUsers.find(u => u.id === userId);
      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json({ id: user.id, name: user.name, email: user.email });
    }
  } catch (err) {
    console.error('Auth/me error:', err.message);
    res.status(401).json({ message: 'Token invalid or expired' });
  }
});

module.exports = router;
