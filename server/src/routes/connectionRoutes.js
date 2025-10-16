// routes/connectionRoutes.js
const express = require("express");
const {
  sendConnectionRequest,
  acceptConnectionRequest,
  getIncomingRequests,
  getOutgoingRequests,
  getAcceptedConnections,
} = require("../controllers/connectionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/request", protect, sendConnectionRequest);
router.post("/accept", protect, acceptConnectionRequest);
router.get("/incoming", protect, getIncomingRequests);
router.get("/outgoing", protect, getOutgoingRequests);
router.get("/accepted", protect, getAcceptedConnections);

module.exports = router;
