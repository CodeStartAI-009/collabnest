import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import ProfileCard from "../components/profile/ProfileCard";
import ProjectCard from "../components/projects/ProjectCard";
import ConnectionList from "../components/profile/ConnectionList";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      {/* Navbar */}
      <Navbar />

      <div className="dashboard-main">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 space-y-6">
          {/* Welcome Header */}
          <section>
            <h1>
              Welcome back, {user?.fullName || user?.username || "User"} 👋
            </h1>
            <p>Here’s what’s happening in your network today.</p>
          </section>

          {/* Profile & Connections */}
          <section className="dashboard-profile-connections">
            <div>
              <ProfileCard user={user} />
            </div>
            <div>
              <ConnectionList />
            </div>
          </section>

          {/* Projects Section */}
          <section>
            <h2>Your Projects</h2>
            <div className="dashboard-projects">
              <ProjectCard
                project={{
                  title: "AI Startup Idea",
                  description: "Collaborate on an AI SaaS tool",
                }}
              />
              <ProjectCard
                project={{
                  title: "E-commerce Platform",
                  description: "Looking for frontend devs",
                }}
              />
            </div>
          </section>

          {/* Blog Section */}
          <section>
            <h2>From the Blog</h2>
            <div className="dashboard-blogs">
              <button
                onClick={() => navigate("/blogs")}
                className="view-blogs-btn"
              >
                View Blogs
              </button>
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;
