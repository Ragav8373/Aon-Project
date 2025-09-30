const express = require("express");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const { SECRET_KEY } = require("../middleware/authMiddleware");

const router = express.Router();

// LOGIN API
router.post("/", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM students WHERE username = ?", [username], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(401).json({ message: "User not found" });

    const student = result[0];
    if (password === student.password) {
      const token = jwt.sign({ id: student.id, username: student.username }, SECRET_KEY, { expiresIn: "1h" });
      res.json({ message: "Login successful", token });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

module.exports = router;
