const bcrypt = require("bcryptjs");
const pool = require("../database/db");
const { loginUsername, loginPassword } = require("../config");

async function createDefaultUser() {
  const hashedPassword = await bcrypt.hash(loginPassword, 10);

  await pool.query(
    "INSERT IGNORE INTO users (username, password) VALUES (?, ?)",
    [loginUsername, hashedPassword]
  );
}

async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const [users] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);
  const user = users[0];

  if (!user) {
    return res.status(401).json({ message: "Wrong username or password" });
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password);

  if (!passwordIsCorrect) {
    return res.status(401).json({ message: "Wrong username or password" });
  }

  req.session.user = { id: user.id, username: user.username };
  res.json({ message: "Login successful", user: req.session.user });
}

function me(req, res) {
  res.json({ user: req.session.user || null });
}

function logout(req, res) {
  req.session.destroy(() => {
    res.json({ message: "Logged out" });
  });
}

module.exports = {
  createDefaultUser,
  login,
  me,
  logout
};
