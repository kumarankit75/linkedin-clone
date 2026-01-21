// import { useEffect, useState } from "react";
// import Router from "next/router";
// import Navbar from "../components/Navbar";
// import { apiRequest } from "../services/api";

// export default function Profile() {
//   const [profile, setProfile] = useState({});
//   const [posts, setPosts] = useState([]);
//   const [headline, setHeadline] = useState("");
//   const [about, setAbout] = useState("");

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   async function loadProfile() {
//     try {
//       const p = await apiRequest("/api/profile/me");
//       setProfile(p);
//       setHeadline(p.headline || "");
//       setAbout(p.about || "");

//       const postRes = await apiRequest("/api/profile/me/posts");
//       setPosts(postRes.posts);
//     } catch {
//       Router.push("/login");
//     }
//   }

//   async function saveProfile() {
//     await apiRequest("/api/profile/me", {
//       method: "PUT",
//       body: JSON.stringify({ headline, about }),
//     });
//     alert("Profile updated");
//   }

//   return (
//     <div>
//       <Navbar />

// {/* <div className="bg-red-600 text-white p-6 text-xl">
//   Tailwind runtime test
// </div> */}






//       <div style={{ maxWidth: 700, margin: "40px auto" }}>
//         <h2>{profile.full_name}</h2>

//         <input
//           placeholder="Headline"
//           value={headline}
//           onChange={(e) => setHeadline(e.target.value)}
//           style={{ width: "100%", padding: 8, marginTop: 10 }}
//         />

//         <textarea
//           placeholder="About"
//           value={about}
//           onChange={(e) => setAbout(e.target.value)}
//           rows={4}
//           style={{ width: "100%", padding: 8, marginTop: 10 }}
//         />

//         <button onClick={saveProfile} style={{ marginTop: 10 }}>
//           Save Profile
//         </button>

//         <hr style={{ margin: "30px 0" }} />

//         <h3>My Posts</h3>

//         {posts.map((p) => (
//           <div
//             key={p.id}
//             style={{
//               border: "1px solid #ddd",
//               padding: 12,
//               marginBottom: 12,
//             }}
//           >
//             <p>{p.content}</p>
//             <small>{new Date(p.created_at).toLocaleString()}</small>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// // <div className="bg-red-500 text-white p-6">
// //   Tailwind Test
// // </div>




//ui polish 
import { useEffect, useState } from "react";
import Router from "next/router";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

export default function Profile() {
  const [profile, setProfile] = useState({});
  const [posts, setPosts] = useState([]);
  const [headline, setHeadline] = useState("");
  const [about, setAbout] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const p = await apiRequest("/api/profile/me");
      setProfile(p);
      setHeadline(p.headline || "");
      setAbout(p.about || "");

      const postRes = await apiRequest("/api/profile/me/posts");
      setPosts(postRes.posts);
    } catch {
      Router.push("/login");
    }
  }

  async function saveProfile() {
    await apiRequest("/api/profile/me", {
      method: "PUT",
      body: JSON.stringify({ headline, about }),
    });
    alert("Profile updated");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          {profile.full_name}
        </h2>

        <input
          className="w-full border rounded p-2 mt-4"
          placeholder="Headline"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
        />

        <textarea
          className="w-full border rounded p-2 mt-3"
          rows={4}
          placeholder="About"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
        />

        <button
          onClick={saveProfile}
          className="mt-3 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Save Profile
        </button>

        <hr className="my-6" />

        <h3 className="text-lg font-semibold mb-3">
          My Posts
        </h3>

        {posts.length === 0 && (
          <p className="text-gray-500">
            You haven’t posted anything yet.
          </p>
        )}

        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-white border rounded-lg p-4 mb-4 shadow-sm"
          >
            <p className="text-gray-800">{p.content}</p>
            <small className="text-gray-500">
              {new Date(p.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
