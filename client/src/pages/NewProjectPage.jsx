import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";

export default function NewProjectPage() {
  const { token } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(
        "/projects",
        { name, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate(`/projects/${res.data._id}`);
    } catch (err) {
      console.error("Failed to create project:", err);
      alert(err.response?.data?.message || "Failed to create project");
    }
  };

  return (
    <div className="new-project-page">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <main>
          <h2>Create New Project</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Project Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <textarea
              placeholder="Project Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
            <button type="submit">Create Project</button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
}
