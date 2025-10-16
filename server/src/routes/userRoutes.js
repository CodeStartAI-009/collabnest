const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getAllUsers,
  getUserProfileById,
} = require("../controllers/userController");

const router = express.Router();

router.get("/", protect, getAllUsers);
router.get("/:id", protect, getUserProfileById);

module.exports = router;
