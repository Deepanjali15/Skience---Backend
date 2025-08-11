const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000; // or any port you like

// Replace with your own MongoDB connection string
import dotenv from 'dotenv';
dotenv.config();

const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors()); // Enable CORS so your frontend can call backend
app.use(express.json()); // Parse JSON requests

// Suggestion schema & model
const suggestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Suggestion = mongoose.model('Suggestion', suggestionSchema);

// POST endpoint to save suggestion
app.post('/api/suggestions', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Suggestion text is required' });

    const newSuggestion = new Suggestion({ text });
    await newSuggestion.save();

    res.status(201).json({ message: 'Suggestion saved successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
