// controllers/connectionController.js
const Connection = require("../models/Connection");
const Profile = require("../models/Profile");

// Send connection request
exports.sendConnectionRequest = async (req, res) => {
  try {
    const { targetUserId } = req.body;
    if (targetUserId === req.user.id)
      return res.status(400).json({ message: "Cannot connect to yourself" });

    const existing = await Connection.findOne({
      $or: [
        { requester: req.user.id, recipient: targetUserId },
        { requester: targetUserId, recipient: req.user.id },
      ],
    });

    if (existing)
      return res
        .status(400)
        .json({ message: "Connection or request already exists" });

    const newConnection = await Connection.create({
      requester: req.user.id,
      recipient: targetUserId,
      status: "pending",
    });

    res.status(201).json({ message: "Request sent", connection: newConnection });
  } catch (err) {
    console.error("❌ sendConnectionRequest error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Accept connection request
exports.acceptConnectionRequest = async (req, res) => {
  try {
    const { connectionId } = req.body;
    const connection = await Connection.findById(connectionId);

    if (!connection)
      return res.status(404).json({ message: "Request not found" });

    if (connection.recipient.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    connection.status = "accepted";
    await connection.save();

    res.json({ message: "Connection accepted", connection });
  } catch (err) {
    console.error("❌ acceptConnectionRequest error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get incoming requests
exports.getIncomingRequests = async (req, res) => {
  try {
    const requests = await Connection.find({
      recipient: req.user.id,
      status: "pending",
    }).populate("requester", "email fullName");

    res.json({ requests });
  } catch (err) {
    console.error("❌ getIncomingRequests error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get outgoing requests
exports.getOutgoingRequests = async (req, res) => {
  try {
    const requests = await Connection.find({
      requester: req.user.id,
      status: "pending",
    }).populate("recipient", "email fullName");

    res.json({ requests });
  } catch (err) {
    console.error("❌ getOutgoingRequests error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get accepted connections
exports.getAcceptedConnections = async (req, res) => {
  try {
    const connections = await Connection.find({
      $or: [
        { requester: req.user.id, status: "accepted" },
        { recipient: req.user.id, status: "accepted" },
      ],
    }).populate("requester recipient", "email fullName");

    res.json({ connections });
  } catch (err) {
    console.error("❌ getAcceptedConnections error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
