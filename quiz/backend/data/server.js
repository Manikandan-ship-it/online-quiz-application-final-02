const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API route to get questions
app.get('/api/questions', (req, res) => {
  const data = fs.readFileSync(path.join(__dirname, 'data/questions.json'), 'utf-8');
  const questions = JSON.parse(data);
  res.json(questions);
});

// Fallback route (for HTML5 routing or default)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
