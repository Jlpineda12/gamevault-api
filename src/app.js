const express = require('express');
const cors = require('cors');
const path = require('path');
const gamesRouter = require('./routes/games');

const app = express();
const publicDir = path.join(__dirname, '..', 'public');
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(publicDir));
app.use('/games', gamesRouter);

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎮 GameVault en http://localhost:${PORT}`);
});