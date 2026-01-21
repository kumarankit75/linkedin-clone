// // import { useState } from "react";
// // import { useRouter } from "next/router";
// // import { apiRequest } from "@/services/api";
// // import { setToken } from "@/utils/auth";

// // export default function Login() {
// //   const router = useRouter();
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     try {
// //       const res = await apiRequest("/api/auth/login", {
// //         method: "POST",
// //         body: JSON.stringify({ email, password }),
// //       });
// //       setToken(res.token);
// //       router.push("/feed");
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   return (
// //     <div style={{ padding: 40 }}>
// //       <h2>Login</h2>
// //       {error && <p style={{ color: "red" }}>{error}</p>}
// //       <form onSubmit={handleSubmit}>
// //         <input
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />
// //         <br />
// //         <input
// //           placeholder="Password"
// //           type="password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />
// //         <br />
// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // }



// //ui polish

// import { useState } from "react";
// import Router from "next/router";
// import { apiRequest } from "../services/api";
// import { setToken, getToken } from "../utils/auth";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function handleLogin(e) {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const res = await apiRequest("/api/auth/login", {
//         method: "POST",
//         body: JSON.stringify({ email, password }),
//       });

//       setToken(res.token);
//       Router.push("/feed");
//     } catch (err) {
//       setError(err.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="bg-white border rounded-lg shadow-sm w-full max-w-md p-8">
//         <h2 className="text-2xl font-semibold text-gray-800 text-center">
//           Sign in
//         </h2>

//         <p className="text-gray-500 text-center mt-2">
//           Welcome back to LinkedIn Clone
//         </p>

//         {error && (
//           <p className="mt-4 text-sm text-red-600 text-center">
//             {error}
//           </p>
//         )}

//         <form onSubmit={handleLogin} className="mt-6 space-y-4">
//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//               placeholder="you@example.com"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//               placeholder="••••••••"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? "Signing in..." : "Sign in"}
//           </button>
//         </form>

//         <p className="text-sm text-gray-500 text-center mt-6">
//           Don’t have an account?{" "}
//           <span
//             className="text-blue-600 cursor-pointer hover:underline"
//             onClick={() => Router.push("/register")}
//           >
//             Register
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }


// ui with dark + register

import { useState } from "react";
import Router from "next/router";
import { apiRequest } from "../services/api";
import { setToken } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      setToken(res.token);
      Router.push("/feed");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 border border-gray-700 rounded-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-semibold text-gray-100 text-center">
          Sign in
        </h2>

        <p className="text-gray-400 text-center mt-2">
          Welcome back
        </p>

        {error && (
          <p className="mt-4 text-sm text-red-500 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-gray-100 focus:outline-none focus:ring focus:ring-blue-600"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-gray-100 focus:outline-none focus:ring focus:ring-blue-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-sm text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={() => Router.push("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
