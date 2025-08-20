const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all complaints
router.get("/", (req, res) => {
  db.query("SELECT * FROM complaints ORDER BY date DESC", (err, results) => {
    if (err) {
      console.error("Error fetching complaints:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results);
    }
  });
});

// Submit a new complaint
router.post("/", (req, res) => {
  const { name, email, category, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const sql = "INSERT INTO complaints (name, email, category, message) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, category, message], (err, result) => {
    if (err) {
      console.error("Error inserting complaint:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json({ message: "Complaint submitted successfully!" });
    }
  });
});

module.exports = router;
// Mark complaint as resolved
router.put("/:id", (req, res) => {
  const id = req.params.id;

  const sql = "UPDATE complaints SET status = 'Resolved' WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error updating complaint:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json({ message: "Complaint marked as resolved!" });
    }
  });
});
