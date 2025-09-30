// const express = require("express");
// const db = require("../config/db");
// const { verifyToken } = require("../middleware/authMiddleware");

// const router = express.Router();

// // GET STUDENT DATA (Protected)
// router.get("/", verifyToken, (req, res) => {
//   const userId = req.user.id;
//   db.query("SELECT username, name, email, mobile FROM students WHERE id = ?", [userId], (err, result) => {
//     if (err) return res.status(500).json({ error: err });
//     res.json(result);
//   });
// });

// // ADD NEW STUDENT (Protected)
// router.post("/", verifyToken, (req, res) => {
//   const { username, password, name, email, mobile } = req.body;

//   // Check for duplicate username
//   db.query("SELECT * FROM students WHERE username = ?", [username], (err, result) => {
//     if (err) return res.status(500).json({ error: err });
//     if (result.length > 0) return res.status(400).json({ message: "Username already exists" });

//     // Insert new student
//     const sql = "INSERT INTO students (username, password, name, email, mobile) VALUES (?, ?, ?, ?, ?)";
//     db.query(sql, [username, password, name, email, mobile], (err, result) => {
//       if (err) return res.status(500).json({ error: err });
//       res.status(201).json({ message: "Student added successfully", id: result.insertId });
//     });
//   });
// });

// module.exports = router;
