import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/EditBlog.css";

export default function EditBlogPage() {
  const { id } = useParams(); // blog id from URL
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({
    title: "",
    content: "",
    media: null,
  });
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Fetch blog details
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await API.get(`/blogs/${id}`);
        setForm({
          title: res.data.title,
          content: res.data.content,
          media: null, // keep null until new upload
        });
        if (res.data.mediaUrl) {
          setPreview(res.data.mediaUrl);
        }
      } catch (err) {
        console.error("❌ Error fetching blog:", err);
        setMessage("Failed to load blog.");
      }
    };
    fetchBlog();
  }, [id]);

  // Handle field changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle file upload preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, media: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("content", form.content);
      if (form.media) formData.append("media", form.media);

      await API.put(`/blogs/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("✅ Blog updated!");
      navigate("/profile"); // redirect back to profile
    } catch (err) {
      console.error("❌ Error updating blog:", err);
      setMessage("Failed to update blog.");
    }
  };

  return (
    <div className="edit-blog-page">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <main className="blog-form-container">
          <h2>Edit Blog</h2>
          {message && <p>{message}</p>}

          <form onSubmit={handleSubmit} className="blog-form">
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Blog Title"
              required
            />
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your blog..."
              rows="6"
              required
            />

            {preview && (
              <div className="media-preview">
                {preview.endsWith(".mp4") || preview.includes("video") ? (
                  <video src={preview} controls width="300" />
                ) : (
                  <img src={preview} alt="Preview" width="200" />
                )}
              </div>
            )}

            <input type="file" accept="image/*,video/*" onChange={handleFileChange} />

            <button type="submit">💾 Save Changes</button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
}
