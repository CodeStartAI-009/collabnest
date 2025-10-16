import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/Blog.css";

export default function BlogPostPage() {
  const { token } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [media, setMedia] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (media) formData.append("media", media);

    try {
      await API.post("/blogs", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage("✅ Blog posted successfully!");
      setTitle("");
      setContent("");
      setMedia(null);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "❌ Error posting blog");
    }
  };

  return (
    <div className="blog-post-page">
      <Navbar />
      <div className="blog-main">
        <Sidebar />
        <main className="blog-container">
          <h2>Create Blog</h2>
          {message && <p>{message}</p>}
          <form onSubmit={handleSubmit} className="blog-form">
            <input
              type="text"
              placeholder="Blog Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Blog Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setMedia(e.target.files[0])}
            />
            <button type="submit">Post Blog</button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
}
