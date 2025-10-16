// server.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const Message = require("./models/Message");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: ["http://localhost:5173"], methods: ["GET", "POST"] },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.get("/", (req, res) => res.send("✅ API Running"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/connections", require("./routes/connectionRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));

// Socket.io chat setup
io.on("connection", (socket) => {
  console.log("🔌 Socket connected:", socket.id);

  socket.on("join", (userId) => {
    if (userId) socket.join(userId);
  });

  socket.on("sendMessage", async (msg) => {
    try {
      const newMsg = await Message.create(msg);
      io.to(msg.sender).emit("newMessage", newMsg);
      io.to(msg.recipient).emit("newMessage", newMsg);
    } catch (err) {
      console.error("❌ Message error:", err);
    }
  });

  socket.on("disconnect", () =>
    console.log("❌ Socket disconnected:", socket.id)
  );
});

const PORT = process.env.PORT || 5050;
server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
