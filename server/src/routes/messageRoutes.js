const express = require("express");
const router = express.Router();
const { getMessages, sendMessage } = require("../controllers/messageController");

router.post("/history", getMessages);
router.post("/send", sendMessage);

module.exports = router;
