const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE BLOG
router.post("/", (req, res) => {
  const { title, content, author } = req.body;

  const query =
    "INSERT INTO blogs (title, content, author) VALUES (?, ?, ?)";

  db.run(query, [title, content, author], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Blog post created successfully",
      postId: this.lastID,
    });
  });
});


// GET ALL BLOGS
router.get("/", (req, res) => {
  const query = "SELECT * FROM blogs ORDER BY created_at DESC";

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
});

// GET SINGLE BLOG BY ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM blogs WHERE id = ?";

  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!row) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(row);
  });
});

// UPDATE BLOG
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;

  const query = `
    UPDATE blogs
    SET title = ?, content = ?, author = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(query, [title, content, author, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json({ message: "Blog updated successfully" });
  });
});

// DELETE BLOG
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM blogs WHERE id = ?";

  db.run(query, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json({ message: "Blog deleted successfully" });
  });
});

module.exports = router;
