import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api";
import Navbar from "../components/global/Navbar";
import Sidebar from "../components/global/Sidebar";
import Footer from "../components/global/Footer";
import { Link } from "react-router-dom";
import "../styles/ConnectionsPage.css";

export default function ConnectionsPage() {
  const { token, user } = useContext(AuthContext);

  const [connections, setConnections] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [users, setUsers] = useState([]);

  const renderUserName = (obj) => obj?.fullName || obj?.email || "Unknown";

  useEffect(() => {
    const fetchData = async () => {
      if (!token || !user) return;

      try {
        // ✅ Accepted connections
        const resConnections = await API.get("/connections/accepted", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const acceptedConnections = Array.isArray(resConnections.data.connections)
          ? resConnections.data.connections
          : [];
        setConnections(acceptedConnections);

        // ✅ Incoming requests
        const resIncoming = await API.get("/connections/incoming", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const incoming = Array.isArray(resIncoming.data.requests)
          ? resIncoming.data.requests
          : [];
        setIncomingRequests(incoming);

        // ✅ Outgoing requests
        const resOutgoing = await API.get("/connections/outgoing", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const outgoing = Array.isArray(resOutgoing.data.requests)
          ? resOutgoing.data.requests
          : [];
        setOutgoingRequests(outgoing);

        // ✅ All users
        const resUsers = await API.get("/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const allUsers = Array.isArray(resUsers.data.users)
          ? resUsers.data.users
          : [];

        // IDs of connected users (accepted + incoming + outgoing)
        const connectedIds = [
          ...acceptedConnections
            .map((c) => {
              if (!c || !c.requester || !c.recipient) return null;
              return c.requester._id === user._id ? c.recipient._id : c.requester._id;
            })
            .filter(Boolean),
          ...incoming.map((r) => r.requester?._id).filter(Boolean),
          ...outgoing.map((r) => r.recipient?._id).filter(Boolean),
        ];

        // Filter users: exclude self and already connected/requested
        const filteredUsers = allUsers.filter(
          (u) => u._id !== user._id && !connectedIds.includes(u._id)
        );
        setUsers(filteredUsers);
      } catch (err) {
        console.error(err.response?.data || err);
      }
    };

    fetchData();
  }, [token, user]);

  const acceptRequest = async (connectionId) => {
    try {
      await API.post(
        "/connections/accept",
        { connectionId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const acceptedReq = incomingRequests.find((r) => r._id === connectionId);
      if (acceptedReq) setConnections([...connections, acceptedReq]);
      setIncomingRequests(incomingRequests.filter((r) => r._id !== connectionId));
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  const sendRequest = async (targetUserId) => {
    try {
      await API.post(
        "/connections/request",
        { targetUserId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const userObj = users.find((u) => u._id === targetUserId);
      if (userObj)
        setOutgoingRequests([...outgoingRequests, { recipient: userObj }]);
      setUsers(users.filter((u) => u._id !== targetUserId));
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <div className="connections-page">
      <Navbar />
      <div className="connections-main">
        <Sidebar />
        <main className="connections-container">

          {/* Accepted connections */}
          <h2>Your Connections</h2>
          {connections.length === 0 ? (
            <p>No connections yet.</p>
          ) : (
            <ul>
              {connections
                .map((c) => {
                  if (!c || !c.requester || !c.recipient) return null;
                  const other =
                    c.requester._id === user._id ? c.recipient : c.requester;
                  return other && other._id !== user._id ? other : null;
                })
                .filter(Boolean)
                .map((otherUser) => (
                  <li key={otherUser._id}>
                    <Link to={`/connections/${otherUser._id}`}>
                      {renderUserName(otherUser)}
                    </Link>
                  </li>
                ))}
            </ul>
          )}

          {/* Incoming requests */}
          <h2>Incoming Requests</h2>
          {incomingRequests.length === 0 ? (
            <p>No pending requests.</p>
          ) : (
            <ul>
              {incomingRequests
                .filter((r) => r.requester && r.requester._id !== user._id)
                .map((r) => (
                  <li key={r._id}>
                    <Link to={`/connections/${r.requester._id}`}>
                      {renderUserName(r.requester)}
                    </Link>
                    <button onClick={() => acceptRequest(r._id)}>Accept</button>
                  </li>
                ))}
            </ul>
          )}

          {/* Outgoing requests */}
          <h2>Requests Sent</h2>
          {outgoingRequests.length === 0 ? (
            <p>No requests sent yet.</p>
          ) : (
            <ul>
              {outgoingRequests
                .filter((r) => r.recipient && r.recipient._id !== user._id)
                .map((r) => (
                  <li key={r.recipient._id}>
                    <Link to={`/connections/${r.recipient._id}`}>
                      {renderUserName(r.recipient)}
                    </Link>{" "}
                    - Pending
                  </li>
                ))}
            </ul>
          )}

          {/* Other users */}
          <h2>Other Users</h2>
          {users.length === 0 ? (
            <p>No users available.</p>
          ) : (
            <ul>
              {users
                .filter((u) => u._id !== user._id)
                .map((u) => (
                  <li key={u._id}>
                    <Link to={`/connections/${u._id}`}>
                      {renderUserName(u)}
                    </Link>
                    <button onClick={() => sendRequest(u._id)}>Connect</button>
                  </li>
                ))}
            </ul>
          )}

        </main>
      </div>
      <Footer />
    </div>
  );
}
