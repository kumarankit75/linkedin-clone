// import Router from "next/router";
// import { logout } from "../utils/auth";

// export default function Navbar() {
//   const go = (path) => Router.push(path);

//   const handleLogout = () => {
//     logout();
//     Router.push("/login");
//   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         gap: 16,
// //         padding: 16,
// //         borderBottom: "1px solid #ddd",
// //         marginBottom: 20,
// //       }}
// //     >
// //       <button onClick={() => go("/feed")}>Feed</button>
// //       <button onClick={() => go("/connections")}>Connections</button>
// // <button onClick={() => go("/profile")}>Profile</button>

// //       <div style={{ flex: 1 }} />
// //       <button onClick={() => go("/requests")}>Requests</button>
// //       <button onClick={handleLogout}>Logout</button>
// //     </div>
// //   );



// return (
//   <div className="bg-white border-b shadow-sm">
//     <div className="max-w-5xl mx-auto flex items-center gap-6 px-6 py-4">
//       <button
//         onClick={() => go("/feed")}
//         className="font-semibold text-gray-700 hover:text-blue-600"
//       >
//         Feed
//       </button>

//       <button
//         onClick={() => go("/connections")}
//         className="font-semibold text-gray-700 hover:text-blue-600"
//       >
//         Connections
//       </button>

//       <button
//         onClick={() => go("/requests")}
//         className="font-semibold text-gray-700 hover:text-blue-600"
//       >
//         Requests
//       </button>

//       <button
//         onClick={() => go("/profile")}
//         className="font-semibold text-gray-700 hover:text-blue-600"
//       >
//         Profile
//       </button>

//       <div className="flex-1" />

//       <button
//         onClick={handleLogout}
//         className="text-sm text-red-600 hover:underline"
//       >
//         Logout
//       </button>
//     </div>
//   </div>
// );

// }




import Router from "next/router";
import { logout } from "../utils/auth";

export default function Navbar() {
  const go = (path) => Router.push(path);

  const handleLogout = () => {
    logout();
    Router.push("/login");
  };

  return (
    <div className="bg-white border-b shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center gap-6 px-6 py-4">
        <button
          onClick={() => go("/feed")}
          className="font-semibold text-gray-700 hover:text-blue-600"
        >
          Feed
        </button>

        <button
          onClick={() => go("/connections")}
          className="font-semibold text-gray-700 hover:text-blue-600"
        >
          Connections
        </button>

        <button
          onClick={() => go("/requests")}
          className="font-semibold text-gray-700 hover:text-blue-600"
        >
          Requests
        </button>

        <button
          onClick={() => go("/profile")}
          className="font-semibold text-gray-700 hover:text-blue-600"
        >
          Profile
        </button>

        <div className="flex-1" />

        <button
          onClick={handleLogout}
          className="text-sm text-red-600 hover:underline"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
