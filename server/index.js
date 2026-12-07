import express from 'express';
import quotes from './quotes.js';

const app = express();
const PORT = 3001;

// GET /quote?last=3 returns a random quote, skipping the one with id 3
app.get('/quote', (req, res) => {
  const choices = quotes.filter((q) => q.id !== Number(req.query.last));
  res.json(choices[Math.floor(Math.random() * choices.length)]);
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
