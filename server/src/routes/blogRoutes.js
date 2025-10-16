const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Blog = require("../models/Blog");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Create blog
router.post("/", protect, upload.single("media"), async (req, res) => {
  try {
    const blog = new Blog({
      title: req.body.title,
      content: req.body.content,
      author: req.user.id,
      mediaUrl: req.file ? `/uploads/${req.file.filename}` : null,
      mediaType: req.file
        ? req.file.mimetype.startsWith("image")
          ? "image"
          : "video"
        : null,
    });
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    console.error("❌ Blog Post Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all blogs
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "fullName username")
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error("❌ Blog Fetch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get logged-in user's blogs
router.get("/mine", protect, async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(blogs);
  } catch (err) {
    console.error("❌ My Blogs Fetch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single blog
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "fullName username"
    );
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (err) {
    console.error("❌ Single Blog Fetch Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update blog
router.put("/:id", protect, upload.single("media"), async (req, res) => {
  try {
    const blog = await Blog.findOne({ _id: req.params.id, author: req.user.id });
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    if (req.file) {
      blog.mediaUrl = `/uploads/${req.file.filename}`;
      blog.mediaType = req.file.mimetype.startsWith("image")
        ? "image"
        : "video";
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    console.error("❌ Blog Update Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete blog
router.delete("/:id", protect, async (req, res) => {
  try {
    const blog = await Blog.findOneAndDelete({
      _id: req.params.id,
      author: req.user.id,
    });
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json({ message: "✅ Blog deleted" });
  } catch (err) {
    console.error("❌ Blog Delete Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
