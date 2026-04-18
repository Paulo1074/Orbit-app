const db = require("../database/db");

const getPosts = (req, res) => {
  db.all(
    `
    SELECT posts.*, users.username, users.avatar
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
    `,
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};

const createPost = (req, res) => {
  const { content, image } = req.body;
  const userId = req.userId;

  db.run(
    "INSERT INTO posts (user_id, content, image) VALUES (?, ?, ?)",
    [userId, content, image],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ id: this.lastID, content, image });
    }
  );
};

const likePost = (req, res) => {
  const { id } = req.params;

  db.run(
    "UPDATE posts SET likes = likes + 1 WHERE id = ?",
    [id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({ success: true });
    }
  );
};

module.exports = { getPosts, createPost, likePost };