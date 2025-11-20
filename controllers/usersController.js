const fs = require('fs').promises;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = 'your_secret_key';

// Dummy array for user data; better to use a database in real projects
let users = [];

async function registerUser(req, res) {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });
  res.json({ message: "User registered successfully." });
}

async function loginUser(req, res) {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (user && await bcrypt.compare(password, user.password)) {
    // Create token
    const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
    res.json({ message: "Login successful.", token });
  } else {
    res.status(401).json({ message: "Invalid credentials." });
  }
}

module.exports = {
  registerUser,
  loginUser
};
