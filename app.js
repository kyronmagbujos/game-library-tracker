// Load environment variables from .env file into process.env
require('dotenv').config();

// Import required core modules
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

// Initialize Express application
const app = express();

// Establish connection to MongoDB Atlas database using MONGODB_URI env variable
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('MongoDB connection error:', err));

// Configure EJS view engine and views directory path
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing URL-encoded form data and JSON payloads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets (CSS, images) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Import application route modules
const indexRouter = require('./routes/index');
const gamesRouter = require('./routes/games');

// Register routes
app.use('/', indexRouter);
app.use('/games', gamesRouter);

// Set server port from environment variable or default to 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
