 // controllers/blogController.js
const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    // Handle media
    const mediaFiles = req.files?.map((file) => {
      const type = file.mimetype.startsWith("video") ? "video" : "image";
      return { type, url: `/uploads/${file.filename}` };
    }) || [];

    const blog = new Blog({
      title,
      content,
      media: mediaFiles,
      author: req.user.id,
    });

    await blog.save();
    res.status(201).json({ message: "Blog created successfully", blog });
  } catch (err) {
    console.error("❌ Error creating blog:", err);
    res.status(500).json({ message: "Server error while creating blog" });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "fullName email");
    res.json({ blogs });
  } catch (err) {
    console.error("❌ Error fetching blogs:", err);
    res.status(500).json({ message: "Server error while fetching blogs" });
  }
};
