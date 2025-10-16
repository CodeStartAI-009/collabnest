import React from "react";
import { Users, MessageCircle, FolderGit2, Zap, Shield, Globe } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
 // default export
import "../styles/landingpage.css";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    { icon: Users, title: "Find Perfect Collaborators", description: "Connect with professionals, developers, and creators who match your skills and vision." },
    { icon: MessageCircle, title: "Real-Time Communication", description: "Chat instantly with your team members. Share ideas, files, and feedback in real-time." },
    { icon: FolderGit2, title: "Project Collaboration", description: "Manage tasks, track progress, and build amazing things together with powerful tools." },
    { icon: Zap, title: "Lightning Fast", description: "Experience seamless performance with instant updates and smooth interactions." },
    { icon: Shield, title: "Secure & Private", description: "Your data is protected with enterprise-grade security and privacy controls." },
    { icon: Globe, title: "Global Network", description: "Join a worldwide community of talented professionals ready to collaborate." },
  ];

  const testimonials = [
    { name: "Sarah Chen", role: "Full-Stack Developer", content: "CollabNest helped me find the perfect design partner for my SaaS project. We shipped in 3 months!", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
    { name: "Marcus Johnson", role: "Product Designer", content: "The best platform for remote collaboration. The real-time chat and project tools are game-changers.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus" },
    { name: "Elena Rodriguez", role: "Startup Founder", content: "I built my entire founding team through CollabNest. The matching algorithm is incredibly accurate.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elena" },
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Find collaborators. Chat. Build amazing things.</h1>
            <p>The all-in-one platform that combines professional networking, real-time messaging, and project collaboration. Connect with talented people and bring your ideas to life.</p>
            <div className="hero-buttons">
              <button className="btn primary" onClick={() => navigate("/signup")}>Join Now</button>
              <button className="btn outline" onClick={() => navigate("/match")}>Explore Projects</button>
            </div>
          </div>
          <div className="hero-image">
            <ImageWithFallback src="https://images.unsplash.com/photo-1670851050245-d861fd433d06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080" alt="Team collaboration" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2>Everything you need to collaborate</h2>
        <p className="section-desc">CollabNest brings together the best features from professional networking, messaging, and project management into one seamless platform.</p>
        <div className="features-grid">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div className="feature-card" key={i}>
                <div className="feature-icon"><Icon /></div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <h2>Loved by professionals worldwide</h2>
        <p className="section-desc">Join thousands of creators building the future together.</p>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p className="testimonial-text">“{t.content}”</p>
              <div className="testimonial-user">
                <img src={t.avatar} alt={t.name} />
                <div>
                  <div className="user-name">{t.name}</div>
                  <div className="user-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to start collaborating?</h2>
        <p>Join CollabNest today and connect with talented professionals from around the world.</p>
        <button className="btn light" onClick={() => navigate("/signup")}>Get Started Free</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">CN</div>
            <span>CollabNest</span>
            <p>The platform for professional collaboration.</p>
          </div>
          <div>
            <h3>Product</h3>
            <ul><li>Features</li><li>Pricing</li><li>Security</li></ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul><li>About</li><li>Blog</li><li>Careers</li></ul>
          </div>
          <div>
            <h3>Support</h3>
            <ul><li>Help Center</li><li>Contact</li><li>Privacy</li></ul>
          </div>
        </div>
        <div className="footer-bottom">© 2025 CollabNest. All rights reserved.</div>
      </footer>
    </div>
  );
}
