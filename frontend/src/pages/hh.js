import React, { useEffect, useState } from "react";
import Router from "next/router";
import { apiRequest } from "../services/api";

export default function Connections() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConnections();
  }, []);

  async function loadConnections() {
    try {
      const res = await apiRequest("/api/connections");
      setConnections(res.connections);
    } catch (err) {
      Router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p style={{ padding: 20 }}>Loading connections...</p>;
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>My Connections</h2>

      {connections.length === 0 && (
        <p>You have no connections yet.</p>
      )}

      {connections.map((user) => (
        <div
          key={user.user_id}
          style={{
            border: "1px solid #ddd",
            padding: 12,
            marginBottom: 12,
          }}
        >
          <strong>{user.full_name}</strong>
        </div>
      ))}
    </div>
  );
}
