// import { useEffect, useState } from "react";
// import Router from "next/router";
// import Navbar from "../components/Navbar";
// import { apiRequest } from "../services/api";

// export default function Requests() {
//   const [requests, setRequests] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadRequests();
//   }, []);

//   async function loadRequests() {
//     try {
//       const res = await apiRequest("/api/connections/pending");
//       setRequests(res.requests);
//     } catch {
//       Router.push("/login");
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function respond(requesterId, action) {
//     try {
//       await apiRequest(`/api/connections/${action}`, {
//         method: "POST",
//         body: JSON.stringify({ requester_id: requesterId }),
//       });
//       loadRequests(); // refresh
//     } catch (err) {
//       alert(err.message);
//     }
//   }

//   if (loading) return <p style={{ padding: 20 }}>Loading requests...</p>;

//   return (
//     <div>
//       <Navbar />
//       <div style={{ maxWidth: 600, margin: "40px auto" }}>
//         <h2>Pending Requests</h2>

//         {requests.length === 0 && <p>No pending requests.</p>}

//         {requests.map((r) => (
//           <div
//             key={r.requester_id}
//             style={{
//               border: "1px solid #ddd",
//               padding: 12,
//               marginBottom: 12,
//             }}
//           >
//             <strong>{r.full_name}</strong>
//             <div style={{ marginTop: 8 }}>
//               <button onClick={() => respond(r.requester_id, "accept")}>
//                 Accept
//               </button>
//               <button
//                 style={{ marginLeft: 8 }}
//                 onClick={() => respond(r.requester_id, "reject")}
//               >
//                 Reject
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




//ui polish 
import { useEffect, useState } from "react";
import Router from "next/router";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

export default function Requests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRequests();
  }, []);

  async function loadRequests() {
    try {
      const res = await apiRequest("/api/connections/pending");
      setRequests(res.requests);
    } catch {
      Router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  async function respond(requesterId, action) {
    await apiRequest(`/api/connections/${action}`, {
      method: "POST",
      body: JSON.stringify({ requester_id: requesterId }),
    });
    loadRequests();
  }

  if (loading) {
    return <p className="p-6">Loading requests...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-xl mx-auto px-4 py-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Pending Requests
        </h2>

        {requests.length === 0 && (
          <p className="text-center text-gray-500">
            No pending requests 🎉
          </p>
        )}

        {requests.map((r) => (
          <div
            key={r.requester_id}
            className="bg-white border rounded-lg p-4 shadow-sm"
          >
            <strong className="text-gray-800">
              {r.full_name}
            </strong>

            <div className="mt-3">
              <button
                onClick={() => respond(r.requester_id, "accept")}
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
              >
                Accept
              </button>

              <button
                onClick={() => respond(r.requester_id, "reject")}
                className="ml-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
