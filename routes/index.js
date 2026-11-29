// Import Express framework and create a modular router
const express = require('express');
const router = express.Router();

// GET / - Render the main home/splash page
router.get('/', (req, res) => {
  res.render('index', { title: 'Game Library Tracker' });
});

// Export index router for use in app.js
module.exports = router;
