import { useEffect, useState, useContext, useRef } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { io } from "socket.io-client";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/ChatPage.css";

export default function ChatPage() {
  const { token, user } = useContext(AuthContext);
  const { userId } = useParams(); // the user you're chatting with
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [chatUser, setChatUser] = useState(null);
  const socketRef = useRef(null);
  const chatEndRef = useRef(null);

  const currentUserId = user?._id || user?.id;

  // Fetch chat user info
  useEffect(() => {
    if (!userId || !token) return;
    fetch(`http://localhost:5050/api/users/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setChatUser)
      .catch(console.error);
  }, [userId, token]);

  // Initialize socket & load messages
  useEffect(() => {
    if (!token || !userId || !currentUserId) return;

    const socket = io("http://localhost:5050", {
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.emit("join", currentUserId);

    // Load previous messages
    socket.emit("getMessages", { user1: currentUserId, user2: userId }, (msgs) => {
      setMessages(msgs || []);
    });

    // Listen for new messages
    socket.on("newMessage", (message) => {
      if (
        (message.sender === userId && message.recipient === currentUserId) ||
        (message.sender === currentUserId && message.recipient === userId)
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [token, userId, currentUserId]);

  // Auto-scroll on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const textTrimmed = text.trim();
    if (!textTrimmed || !socketRef.current) return;

    const message = { sender: currentUserId, recipient: userId, text: textTrimmed };
    socketRef.current.emit("sendMessage", message);
    setText("");
  };

  return (
    <div className="chat-page">
      <Navbar />
      <div className="chat-main">
        <Sidebar />
        <main className="chat-container">
          <h2>Chat with {chatUser?.fullName || chatUser?.email || "User"}</h2>

          <div className="chat-box">
            {messages.map((m, i) => {
              const isMe = m.sender === currentUserId;
              return (
                <div key={i} className={`chat-message ${isMe ? "me" : "other"}`}>
                  <small className="chat-sender">{isMe ? "You" : chatUser?.fullName || "User"}</small>
                  <div className="chat-bubble">{m.text}</div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message..."
              rows={1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />
            <button type="submit">Send</button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
}
