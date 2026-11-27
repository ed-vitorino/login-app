const express = require('express');
const bcrypt = require('bcrypt');
const { db, hasRootPassword, markRootPasswordSet } = require('./db');

const app = express();
const PORT = 3001;

app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// HEALTH
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// LOGIN
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (!user) {
    if (username === 'root' && !hasRootPassword()) {
      return res.json({ needsSetup: true });
    }
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const ok = bcrypt.compareSync(password, user.password_hash);
  if (!ok) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({ username: user.username, role: user.role })
});

// ROOT SETUP
app.post('/api/setup-root', (req, res) => {
  const { password, confirm } = req.body;

  if (hasRootPassword()) {
    return res.status(409).json({ error: 'Root password already set' });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  }
  if (password !== confirm) {
    return res.status(400).json({ error: 'Passwords do not match' });
  }

  const hash = bcrypt.hashSync(password, 10);
  db.prepare(
    'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)'
  ).run('root', hash, 'root');
  markRootPasswordSet();

  res.json({ username: 'root', role: 'root' });
});

// START
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
