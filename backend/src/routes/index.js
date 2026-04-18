const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const postController = require("../controllers/postController");
const auth = require("../middleware/auth");

// auth
router.post("/register", authController.register);
router.post("/login", authController.login);

// posts
router.get("/posts", postController.getPosts);
router.post("/posts", auth, postController.createPost);
router.post("/posts/:id/like", postController.likePost);

module.exports = router;