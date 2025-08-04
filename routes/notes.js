const express = require('express');
const Note = require('../models/Note');
const jwt = require('jsonwebtoken');

const router = express.Router();

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Get all notes for logged-in user
router.get('/', authMiddleware, async (req, res) => {
  const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(notes);
});

// Add a new note
router.post('/', authMiddleware, async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ message: 'Note content required' });
  const note = new Note({ user: req.userId, content });
  await note.save();
  res.status(201).json(note);
});

// Delete a note
router.delete('/:id', authMiddleware, async (req, res) => {
  await Note.deleteOne({ _id: req.params.id, user: req.userId });
  res.json({ success: true });
});

module.exports = router;
