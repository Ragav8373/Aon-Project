// const express = require("express");
// const router = express.Router(); // use router here

// router.post("/app/kggeniuslabs_registration", (req, res) => {
//   console.log("📥 Received forwarded JSON:", req.body);

//   res.json({
//     success: true,
//     message: "JSON received successfully",
//     data: req.body,
//   });
// });


  // just save the json data in backend:


// const express = require("express");
// const router = express.Router();
// const db = require("../config/db"); // MySQL connection file

// router.post("/app/kggeniuslabs_registration", (req, res) => {
//   console.log("📥 Received forwarded JSON:", req.body);

//   const tests = req.body; // forwarded JSON array

//   if (!Array.isArray(tests) || tests.length === 0) {
//     return res.status(400).json({
//       success: false,
//       message: "No test data received"
//     });
//   }

//   // Prepare values for bulk insert
//   const values = tests.map(test => [
//     test.aon_id,
//     test.test_name,
//     test.test_id,
//     test.test_link
//   ]);

//   const sql = "INSERT INTO forwarded_tests (aon_id, test_name, test_id, test_link) VALUES ?";

//   db.query(sql, [values], (err, result) => {
//     if (err) {
//       console.error(" Error saving forwarded tests:", err);
//       return res.status(500).json({
//         success: false,
//         message: "Database error",
//         error: err
//       });
//     }

//     res.json({
//       success: true,
//       message: " Forwarded tests saved successfully",
//       insertedRows: result.affectedRows,
//       data: req.body
//     });
//   });
// });

// const express = require("express");
// const router = express.Router();
// const db = require("../config/db"); // MySQL connection file

// // POST route — save forwarded JSON only if aon_id exists in students
// router.post("/app/kggeniuslabs_registration", (req, res) => {
//   console.log("📥 Received forwarded JSON:", req.body);

//   const tests = req.body;
//   if (!Array.isArray(tests) || tests.length === 0) {
//     return res.status(400).json({ success: false, message: "No test data received" });
//   }

//   // Extract all aon_ids from incoming tests
//   const aonIds = tests.map((t) => t.aon_id);

//   // Check which aon_ids exist in students table
//   const checkSql = "SELECT username FROM students WHERE username IN (?)";
//   db.query(checkSql, [aonIds], (err, results) => {
//     if (err) {
//       console.error("Error checking students table:", err);
//       return res.status(500).json({ success: false, message: "Database error", error: err });
//     }

//     const validUsernames = results.map((row) => row.username);

//     // Separate valid and invalid tests
//     const validTests = tests.filter((t) => validUsernames.includes(t.aon_id));
//     const invalidTests = tests.filter((t) => !validUsernames.includes(t.aon_id));

//     if (validTests.length === 0) {
//       return res.json({
//         success: false,
//         message: "No matching students found. All tests skipped.",
//         skipped: invalidTests,
//       });
//     }

//     // Prepare values for bulk insert
//     const values = validTests.map((t) => [t.aon_id, t.test_name, t.test_id, t.test_link]);
//     const insertSql =
//       "INSERT INTO forwarded_tests (aon_id, test_name, test_id, test_link) VALUES ?";

//     db.query(insertSql, [values], (insertErr, result) => {
//       if (insertErr) {
//         console.error("Error saving forwarded tests:", insertErr);
//         return res.status(500).json({ success: false, message: "Database error", error: insertErr });
//       }

//       res.json({
//         success: true,
//         message: "Forwarded tests saved successfully",
//         insertedRows: result.affectedRows,
//         saved: validTests,
//         skipped: invalidTests,
//       });
//     });
//   });
// });

// // GET route — fetch forwarded tests
// router.get("/forwarded_tests", (req, res) => {
//   const sql = "SELECT * FROM forwarded_tests ORDER BY received_at DESC";
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("Error fetching forwarded tests:", err);
//       return res.status(500).json({ success: false, error: err });
//     }
//     res.json(results);
//   });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const jwt = require("jsonwebtoken");
const { SECRET_KEY, verifyToken } = require("../middleware/auth");

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM students WHERE username = ? AND password = ?";
  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ username: results[0].username }, SECRET_KEY, { expiresIn: "1h" });
    res.json({ token, username: results[0].username });
  });
});

// GET user tests
router.get("/my-tests", verifyToken, (req, res) => {
  const username = req.user.username;
  const sql = "SELECT * FROM forwarded_tests WHERE aon_id = ?";
  db.query(sql, [username], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    res.json(results);
  });
});

// POST forwarded tests (only if AON exists)
router.post("/app/kggeniuslabs_registration", (req, res) => {
  const tests = req.body;
  if (!Array.isArray(tests) || tests.length === 0)
    return res.status(400).json({ message: "No test data received" });

  const aonIds = tests.map((t) => t.aon_id);
  const checkSql = "SELECT username FROM students WHERE username IN (?)";
  db.query(checkSql, [aonIds], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    const validUsernames = results.map((r) => r.username);
    const validTests = tests.filter((t) => validUsernames.includes(t.aon_id));

    if (validTests.length === 0)
      return res.json({ success: false, message: "No matching students found" });

    const values = validTests.map((t) => [t.aon_id, t.test_name, t.test_id, t.test_link]);
    const insertSql = "INSERT INTO forwarded_tests (aon_id, test_name, test_id, test_link) VALUES ?";
    db.query(insertSql, [values], (insertErr, result) => {
      if (insertErr) return res.status(500).json({ message: "Database error" });
      res.json({ success: true, insertedRows: result.affectedRows });
    });
  });
});

module.exports = router;

