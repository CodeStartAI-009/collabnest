const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fullName: { type: String, required: true },
  bio: String,
  skills: [String],
  profilePicUrl: String,
  location: String,
  socialLinks: {
    linkedin: String,
    github: String,
    website: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Profile", profileSchema);
