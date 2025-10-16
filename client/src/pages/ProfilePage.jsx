import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/ProfilePage.css";

export default function ProfilePage() {
  const { token, user, login } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const [blogs, setBlogs] = useState([]); // ✅ user blogs
  const navigate = useNavigate();

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setForm(res.data);
      } catch (err) {
        console.error("Error fetching profile", err);
      }
    };
    if (token) fetchProfile();
  }, [token]);

  // Fetch user blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await API.get("/blogs/mine", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBlogs(res.data);
      } catch (err) {
        console.error("Error fetching user blogs", err);
      }
    };
    if (token) fetchBlogs();
  }, [token]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put("/auth/profile", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data.profile);
      setMessage("✅ Profile updated!");
      login({ ...user, fullName: form.fullName }, token);
    } catch (err) {
      console.error("Error updating profile", err);
      setMessage("❌ Update failed.");
    }
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await API.delete(`/blogs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(blogs.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Error deleting blog", err);
    }
  };

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="profile-page">
      <Navbar />
      <div className="profile-main">
        <Sidebar />
        <main className="profile-container">
          <h2>My Profile</h2>
          {message && <p className="profile-message">{message}</p>}

          {form.profilePicUrl && (
            <div className="profile-pic-preview">
              <img src={form.profilePicUrl} alt="Profile" />
            </div>
          )}

          {/* ✅ Profile form */}
          <form onSubmit={handleSubmit} className="profile-form">
            <input
              type="text"
              name="fullName"
              value={form.fullName || ""}
              onChange={handleChange}
              placeholder="Full Name"
            />
            <textarea
              name="bio"
              value={form.bio || ""}
              onChange={handleChange}
              placeholder="Bio"
            />
            <input
              type="text"
              name="skills"
              value={form.skills?.join(", ") || ""}
              onChange={(e) =>
                setForm({ ...form, skills: e.target.value.split(",") })
              }
              placeholder="Skills (comma separated)"
            />
            <input
              type="text"
              name="profilePicUrl"
              value={form.profilePicUrl || ""}
              onChange={handleChange}
              placeholder="Profile Picture URL"
            />
            <input
              type="text"
              name="location"
              value={form.location || ""}
              onChange={handleChange}
              placeholder="Location"
            />
            <input
              type="text"
              name="linkedin"
              value={form.socialLinks?.linkedin || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, linkedin: e.target.value },
                })
              }
              placeholder="LinkedIn"
            />
            <input
              type="text"
              name="github"
              value={form.socialLinks?.github || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, github: e.target.value },
                })
              }
              placeholder="GitHub"
            />
            <input
              type="text"
              name="website"
              value={form.socialLinks?.website || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  socialLinks: { ...form.socialLinks, website: e.target.value },
                })
              }
              placeholder="Website"
            />
            <button type="submit">Save Changes</button>
          </form>

          {/* ✅ Post Blog Button */}
          <div className="profile-blog-actions">
            <button
              className="post-blog-btn"
              onClick={() => navigate("/blogs/new")}
            >
              ✍️ Post a Blog
            </button>
          </div>

          {/* ✅ My Blogs Section */}
          <section className="my-blogs">
            <h3>My Blogs</h3>
            {blogs.length === 0 ? (
              <p>You haven’t posted any blogs yet.</p>
            ) : (
              blogs.map((blog) => (
                <div key={blog._id} className="blog-card">
                  <h4>{blog.title}</h4>
                  <p>{blog.content.substring(0, 100)}...</p>
                  {blog.mediaUrl && (
                    blog.mediaType === "image" ? (
                      <img
                        src={`http://localhost:5050${blog.mediaUrl}`}
                        alt="blog media"
                        className="blog-media-preview"
                      />
                    ) : (
                      <video
                        src={`http://localhost:5050${blog.mediaUrl}`}
                        controls
                        className="blog-media-preview"
                      />
                    )
                  )}
                  <div className="blog-actions">
                    <button onClick={() => navigate(`/blogs/edit/${blog._id}`)}>
                      ✏️ Edit
                    </button>
                    <button onClick={() => handleDeleteBlog(blog._id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
