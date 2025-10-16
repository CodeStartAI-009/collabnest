import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/BlogListPage.css";

export default function BlogListPage() {
  const { token } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all blogs
  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch blogs:", err);
      setMessage("Failed to load blogs.");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [token]);

  return (
    <div className="blog-page">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <main className="blog-container">
          <h2>Community Blogs</h2>
          {message && <p className="blog-message">{message}</p>}

          {blogs.length > 0 ? (
            <div className="blog-list">
              {blogs.map((blog) => (
                <div key={blog._id} className="blog-card">
                  <h3>{blog.title}</h3>
                  <p className="blog-author">
                    ✍️ {blog.author?.fullName || blog.author?.username}
                  </p>
                  <p>{blog.content}</p>

                  {/* Show image or video if uploaded */}
                  {blog.mediaType === "image" && blog.mediaUrl && (
                    <img
                      src={`http://localhost:5050${blog.mediaUrl}`}
                      alt="Blog Media"
                      className="blog-media"
                    />
                  )}
                  {blog.mediaType === "video" && blog.mediaUrl && (
                    <video
                      controls
                      className="blog-media"
                      src={`http://localhost:5050${blog.mediaUrl}`}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p>No blogs posted yet.</p>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
