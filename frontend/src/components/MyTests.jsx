
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../components/MyTests.css";

// export default function MyTests() {
//   const [tests, setTests] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const token = localStorage.getItem("token");

//   // ✅ Logout and redirect
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login", { replace: true });
//   };

//   // ✅ Fetch user tests securely
//   useEffect(() => {
//     if (!token) {
//       handleLogout();
//       return;
//     }

//     axios
//       .get("http://localhost:3000/api/my-tests", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         setTests(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("❌ Error fetching tests:", err);
//         handleLogout();
//       });
//   }, [token]);

//   if (loading) {
//     return <p className="loading-msg">Loading tests...</p>;
//   }

//   return (
//     <div className="tests-container">
//       {/* Header with Logout on the right */}
//       <div className="tests-header">
//         <h2>My Tests</h2>
//         <button onClick={handleLogout} className="logout-btn">Logout</button>
//       </div>

//       {/* Tests List */}
//       {tests.length === 0 ? (
//         <p className="no-tests-msg">No tests assigned</p>
//       ) : (
//         tests.map((t) => (
//           <div key={t.id} className="test-card">
//             <p className="test-name">{t.test_name}</p>
//             <button
//               onClick={() => window.open(t.test_link, "_blank")}
//               className="take-test-btn"
//             >
//               Take Test
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../components/MyTests.css";

export default function MyTests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  useEffect(() => {
    if (!token) {
      handleLogout();
      return;
    }

    axios
      .get("http://localhost:3000/api/my-tests", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setTests(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching tests:", err);
        handleLogout();
      });
  }, [token]);

  useEffect(() => {
    const handlePopState = () => {
      if (!localStorage.getItem("token")) {
        window.location.href = "/";
      }
    };
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (loading) return <p className="loading-msg">Loading tests...</p>;

  return (
    <div className="mytests-page">
      {/* Navbar */}
      <div className="navbar">
        <h2 className="navbar-title">Aon Tests</h2>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      {/* Tests List */}
      <div className="tests-container">
        {tests.length === 0 ? (
          <p className="no-tests-msg">No tests assigned</p>
        ) : (
          tests.map((t) => (
            <div key={t.id} className="test-card">
              <p className="test-name">{t.test_name}</p>
              <button
                onClick={() => window.open(t.test_link, "_blank")}
                className="take-test-btn"
              >
                Take Test
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
