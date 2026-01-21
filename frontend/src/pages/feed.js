// import { useEffect, useState } from "react";
// import { useRouter } from "next/router";
// import { apiRequest } from "../services/api";
// import { logout } from "../utils/auth";
// import Navbar from "../components/Navbar";

// export default function Feed() {
//   const router = useRouter();
//   const [feed, setFeed] = useState([]);
//   const [content, setContent] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadFeed();
//   }, []);

//   const loadFeed = async () => {
//     try {
//       const res = await apiRequest("/api/feed");
//       setFeed(res.feed);
//     } catch (err) {
//       // token missing or expired
//       router.push("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreatePost = async (e) => {
//     e.preventDefault();
//     if (!content.trim()) return;

//     try {
//       await apiRequest("/api/posts", {
//         method: "POST",
//         body: JSON.stringify({ content }),
//       });
//       setContent("");
//       loadFeed(); // refresh feed
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     router.push("/login");
//   };

//   if (loading) {
//     return <p style={{ padding: 20 }}>Loading feed...</p>;
//   }

//  return (
//   <div>
//     <Navbar />
//     <div style={{ maxWidth: 600, margin: "40px auto" }}>

//       <div style={{ display: "flex", justifyContent: "space-between" }}>
//         <h2>LinkedIn Feed</h2>
//         <button onClick={handleLogout}>Logout</button>
//       </div>

//       {/* Create Post */}
//       <form onSubmit={handleCreatePost} style={{ marginBottom: 20 }}>
//         <textarea
//           placeholder="Start a post..."
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           rows={3}
//           style={{ width: "100%", padding: 10 }}
//         />
//         <button type="submit" style={{ marginTop: 8 }}>
//           Post
//         </button>
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {/* Feed */}
//       {feed.length === 0 && <p>No posts yet</p>}

//       {feed.map((post) => (
//         <div
//           key={post.id}
//           style={{
//             border: "1px solid #ddd",
//             padding: 12,
//             marginBottom: 12,
//           }}
//         >
//           <strong>{post.full_name}</strong>
//           <p style={{ margin: "8px 0" }}>{post.content}</p>
//           <small>
//             {new Date(post.created_at).toLocaleString()}
//           </small>
//         </div>
//       ))}
//     {/* </div> */}
//       </div>
//   </div>
// );

// }





//ui polish 

import { useEffect, useState } from "react";
import Router from "next/router";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

export default function Feed() {
  const [feed, setFeed] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeed();
  }, []);

  async function loadFeed() {
    try {
      const res = await apiRequest("/api/feed");
      setFeed(res.feed);
    } catch {
      Router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreatePost(e) {
    e.preventDefault();
    if (!content.trim()) return;

    await apiRequest("/api/posts", {
      method: "POST",
      body: JSON.stringify({ content }),
    });

    setContent("");
    loadFeed();
  }

  if (loading) {
    return <p className="p-6">Loading feed...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
        <h2 className="text-xl font-semibold text-gray-800">
          LinkedIn Feed
        </h2>

        {/* Create Post */}
        <form
          onSubmit={handleCreatePost}
          className="bg-white border rounded-lg p-4 shadow-sm"
        >
          <textarea
            placeholder="Start a post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            className="w-full border rounded p-2 focus:outline-none focus:ring"
          />
          <div className="text-right mt-2">
            <button
              disabled={!content.trim()}
              className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Post
            </button>
          </div>
        </form>

        {/* Feed */}
        {feed.length === 0 && (
          <p className="text-center text-gray-500">
            No posts yet. Start the conversation 🚀
          </p>
        )}

        {feed.map((post) => (
          <div
            key={post.id}
            className="bg-white border rounded-lg p-4 shadow-sm"
          >
            <strong className="block text-gray-800">
              {post.full_name}
            </strong>
            <p className="my-2 text-gray-700">{post.content}</p>
            <small className="text-gray-500">
              {new Date(post.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
