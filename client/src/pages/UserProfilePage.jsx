import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import "../styles/ProfilePage.css";

export default function UserProfilePage() {
  const { id } = useParams(); // userId of the profile we’re visiting
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);

  const [profile, setProfile] = useState(null);
  const [connections, setConnections] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resProfile, resConnections, resIncoming, resOutgoing] =
          await Promise.all([
            API.get(`/users/${id}`, {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/connections/accepted", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/connections/incoming", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/connections/outgoing", {
              headers: { Authorization: `Bearer ${token}` },
            }),
          ]);

        setProfile(resProfile.data);
        setConnections(resConnections.data.connections || []);
        setIncomingRequests(resIncoming.data.requests || []);
        setOutgoingRequests(resOutgoing.data.requests || []);
      } catch (err) {
        console.error("Error fetching profile or connections", err);
      }
    };

    if (token && id) fetchData();
  }, [id, token]);

  const handleConnect = async () => {
    try {
      const res = await API.post(
        "/connections/request",
        { targetUserId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);

      // Update outgoing requests locally
      setOutgoingRequests([...outgoingRequests, { recipient: { _id: id } }]);
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed to connect");
    }
  };

  if (!profile) return <p>Loading user profile...</p>;

  // 🔎 Check connection statuses
  const isConnected = connections.some(
    (c) =>
      c.status === "accepted" &&
      (c.requester?._id === id || c.recipient?._id === id)
  );

  const hasSentRequest = outgoingRequests.some(
    (r) => r.recipient?._id === id
  );

  const hasIncomingRequest = incomingRequests.some(
    (r) => r.requester?._id === id
  );

  return (
    <div className="profile-page">
      <Navbar />
      <div className="profile-main">
        <Sidebar />
        <main className="profile-container">
          <h2>
            {profile.fullName ||
              profile.userId?.fullName ||
              profile.userId?.email}
          </h2>

          {profile.profilePicUrl && (
            <div className="profile-pic-preview">
              <img src={profile.profilePicUrl} alt="Profile" />
            </div>
          )}

          <p>
            <strong>Bio:</strong> {profile.bio || "-"}
          </p>
          <p>
            <strong>Skills:</strong>{" "}
            {profile.skills?.length ? profile.skills.join(", ") : "-"}
          </p>
          <p>
            <strong>Location:</strong> {profile.location || "-"}
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            {profile.socialLinks?.linkedin ? (
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {profile.socialLinks.linkedin}
              </a>
            ) : (
              "-"
            )}
          </p>

          <p>
            <strong>GitHub:</strong>{" "}
            {profile.socialLinks?.github ? (
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noreferrer"
              >
                {profile.socialLinks.github}
              </a>
            ) : (
              "-"
            )}
          </p>

          <p>
            <strong>Website:</strong>{" "}
            {profile.socialLinks?.website ? (
              <a
                href={profile.socialLinks.website}
                target="_blank"
                rel="noreferrer"
              >
                {profile.socialLinks.website}
              </a>
            ) : (
              "-"
            )}
          </p>

          {/* 🔘 Connect / Chat actions */}
          {profile.userId?._id !== user?._id && (
            <>
              {!isConnected && !hasSentRequest && !hasIncomingRequest && (
                <button className="connect-btn" onClick={handleConnect}>
                  Connect
                </button>
              )}

              {isConnected && (
                <>
                  <p className="profile-message">✅ Already connected</p>
                  <button
                    className="chat-btn"
                    onClick={() => navigate(`/chat/${id}`)}
                  >
                    💬 Chat
                  </button>
                </>
              )}

              {hasSentRequest && (
                <p className="profile-message">📤 Connection request sent</p>
              )}
              {hasIncomingRequest && (
                <p className="profile-message">
                  📥 This user has sent you a connection request
                </p>
              )}
            </>
          )}

          {message && <p className="profile-message">{message}</p>}
        </main>
      </div>
      <Footer />
    </div>
  );
}
