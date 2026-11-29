// Import Mongoose library to define database schema
const mongoose = require('mongoose');

// Define the Mongoose schema for the Game collection
const gameSchema = new mongoose.Schema({
  // Game title field (Required string)
  title: { 
    type: String, 
    required: true 
  },
  // Gaming platform (e.g., PC, PS5, Switch)
  platform: { 
    type: String, 
    required: true 
  },
  // Game genre (e.g., RPG, Action, FPS)
  genre: { 
    type: String, 
    required: true 
  },
  // Completion status restricted to specific values
  completionStatus: { 
    type: String, 
    enum: ['Backlog', 'Playing', 'Completed', 'Abandoned'],
    default: 'Backlog'
  },
  // Game rating on a 1-5 scale
  rating: { 
    type: Number, 
    min: 1, 
    max: 5, 
    default: 3 
  }
}, { 
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true 
});

// Export the Game model based on gameSchema
module.exports = mongoose.model('Game', gameSchema);
