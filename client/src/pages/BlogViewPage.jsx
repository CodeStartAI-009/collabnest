import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";

export default function BlogViewPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await API.get(`/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    };
    fetchBlog();
  }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="blog-view-page">
      <Navbar />
      <div className="blog-main">
        <Sidebar />
        <main className="blog-container">
          <h2>{blog.title}</h2>
          <p>{blog.content}</p>

          {blog.mediaUrl && blog.mediaType === "image" && (
            <img src={blog.mediaUrl} alt="Blog" style={{ maxWidth: "100%" }} />
          )}
          {blog.mediaUrl && blog.mediaType === "video" && (
            <video controls style={{ maxWidth: "100%" }}>
              <source src={blog.mediaUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}

          <p>
            <strong>Author:</strong> {blog.author?.fullName}
          </p>
          <p>
            <strong>Posted on:</strong>{" "}
            {new Date(blog.createdAt).toLocaleDateString()}
          </p>
        </main>
      </div>
      <Footer />
    </div>
  );
}
