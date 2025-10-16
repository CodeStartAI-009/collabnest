// controllers/userController.js
const Profile = require("../models/Profile");

// Get all users (except self)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await Profile.find({ userId: { $ne: req.user.id } })
      .populate("userId", "email role")
      .select("fullName bio skills profilePicUrl");
    res.json({ users });
  } catch (err) {
    console.error("❌ getAllUsers error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get user by ID
exports.getUserProfileById = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.id }).populate(
      "userId",
      "email role"
    );
    if (!profile) return res.status(404).json({ message: "User not found" });
    res.json(profile);
  } catch (err) {
    console.error("❌ getUserProfileById error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
