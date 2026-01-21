// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";
// import { apiRequest } from "../services/api";

// // import React, { useEffect, useState } from "react";
// // import Router from "next/router";
// // import { apiRequest } from "../services/api";
// import Navbar from "../components/Navbar";

// export default function Connections() {
// //   const router = useRouter();
//   const [connections, setConnections] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadConnections();
//   }, []);

//   const loadConnections = async () => {
//     try {
//       const res = await apiRequest("/api/connections");
//       setConnections(res.connections);
//     } catch (err) {
//       router.push("/login");
//     //  Router.push("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return <p style={{ padding: 20 }}>Loading connections...</p>;
//   }

//  return (
//   <div>
//     <Navbar />
//     <div style={{ maxWidth: 600, margin: "40px auto" }}>

//       <h2>My Connections</h2>

//       {connections.length === 0 && (
//         <p>You have no connections yet.</p>
//       )}

//       {connections.map((user) => (
//         <div
//           key={user.user_id}
//           style={{
//             border: "1px solid #ddd",
//             padding: 12,
//             marginBottom: 12,
//           }}
//         >
//           <strong>{user.full_name}</strong>
//         </div>
//       ))}
//       </div>
//   </div>
// );

// }





//ui polish
import { useEffect, useState } from "react";
import Router from "next/router";
import Navbar from "../components/Navbar";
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
    } catch {
      Router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p className="p-6">Loading connections...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-xl mx-auto px-4 py-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          My Connections
        </h2>

        {connections.length === 0 && (
          <p className="text-gray-500 text-center">
            You don’t have any connections yet.
            <br />
            Send requests to grow your network.
          </p>
        )}

        {connections.map((user) => (
          <div
            key={user.user_id}
            className="bg-white border rounded-lg p-4 shadow-sm"
          >
            <strong className="text-gray-800">
              {user.full_name}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}
