const Message = require("../models/Message");

// Get all messages between two users
exports.getMessages = async (req, res) => {
  try {
    const { user1, user2 } = req.body;
    if (!user1 || !user2) return res.status(400).json({ error: "Missing users" });

    const messages = await Message.find({
      $or: [
        { sender: user1, recipient: user2 },
        { sender: user2, recipient: user1 },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Save a new message
exports.sendMessage = async (req, res) => {
  try {
    const { sender, recipient, text } = req.body;
    if (!sender || !recipient || !text)
      return res.status(400).json({ error: "Missing fields" });

    const message = await Message.create({ sender, recipient, text });
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
