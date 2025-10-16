import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import "../../styles/ConnectionList.css";

const ConnectionList = () => {
  const { token, user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [resConnections, resIncoming, resOutgoing, resUsers] =
          await Promise.all([
            API.get("/connections/accepted", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/connections/incoming", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/connections/outgoing", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            API.get("/users", {
              headers: { Authorization: `Bearer ${token}` },
            }),
          ]);

        const accepted = resConnections.data.connections || [];
        const incoming = resIncoming.data.requests || [];
        const outgoing = resOutgoing.data.requests || [];
        const allUsers = resUsers.data.users || [];

        // Collect all connected/requested IDs
        const connectedIds = [
          ...accepted.map((c) =>
            c.requester._id === user._id ? c.recipient._id : c.requester._id
          ),
          ...incoming.map((r) => r.requester._id),
          ...outgoing.map((r) => r.recipient._id),
        ];

        // ✅ filter users that are not self and not already connected/requested
        const filtered = allUsers.filter(
          (u) => u._id !== user._id && !connectedIds.includes(u._id)
        );

        setUsers(filtered);
      } catch (err) {
        console.error("Error fetching users:", err.response?.data || err);
      }
    };

    if (token && user?._id) fetchUsers();
  }, [token, user]);

  const handleView = (id) => {
    navigate(`/connections/${id}`);
  };

  return (
    <div className="connection-list">
      <h3>People You May Know</h3>
      <ul>
        {users.length === 0 ? (
          <p>No suggestions found.</p>
        ) : (
          users.map((u) => (
            <li key={u._id}>
              <div>
                <p>{u.fullName || u.email}</p>
              </div>
              <button onClick={() => handleView(u._id)}>View</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ConnectionList;
