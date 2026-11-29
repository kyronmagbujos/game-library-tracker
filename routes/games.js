// Import Express router and Mongoose Game model
const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// READ Operation: Display all games on the public collection page
router.get('/', async (req, res) => {
  try {
    // Fetch all games from MongoDB sorted by newest first
    const games = await Game.find().sort({ createdAt: -1 });
    // Render catalog view with retrieved documents
    res.render('games/index', { title: 'Game Catalog', games });
  } catch (err) {
    console.error('READ ERROR:', err);
    res.status(500).send('Error retrieving games');
  }
});

// CREATE Operation (Form): Render form to add a new game entry
router.get('/add', (req, res) => {
  res.render('games/add', { title: 'Add New Game' });
});

// CREATE Operation (Submission): Save new game document to MongoDB
router.post('/add', async (req, res) => {
  try {
    const { title, platform, genre, completionStatus, rating } = req.body;
    // Insert new game record into the database
    await Game.create({ title, platform, genre, completionStatus, rating });
    // Redirect back to catalog view after successful insertion
    res.redirect('/games');
  } catch (err) {
    console.error('CREATE ERROR:', err);
    res.status(400).send('Error adding game');
  }
});

// UPDATE Operation (Form): Render edit form pre-filled with game details
router.get('/edit/:id', async (req, res) => {
  try {
    // Find game document by ID URL parameter
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).send('Game not found');
    res.render('games/edit', { title: 'Edit Game', game });
  } catch (err) {
    console.error('EDIT FORM ERROR:', err);
    res.status(500).send('Error fetching game details');
  }
});

// UPDATE Operation (Submission): Save updated game details to MongoDB
router.post('/edit/:id', async (req, res) => {
  try {
    const { title, platform, genre, completionStatus, rating } = req.body;
    // Update matching game document by ID with new data
    await Game.findByIdAndUpdate(req.params.id, { 
      title, platform, genre, completionStatus, rating 
    });
    // Redirect back to catalog view after update
    res.redirect('/games');
  } catch (err) {
    console.error('UPDATE ERROR:', err);
    res.status(400).send('Error updating game');
  }
});

// DELETE Operation: Remove a game document from MongoDB Atlas
router.post('/delete/:id', async (req, res) => {
  try {
    // Delete record matching the provided ID parameter
    await Game.findByIdAndDelete(req.params.id);
    // Redirect back to catalog view after deletion
    res.redirect('/games');
  } catch (err) {
    console.error('DELETE ERROR:', err);
    res.status(500).send('Error deleting game');
  }
});

// Export games router
module.exports = router;
