// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Students from "./pages/Students";
// import AddStudentDetails from "./pages/AddStudentDetails";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
//         <Route path="/addstudentdetails" element={<ProtectedRoute><AddStudentDetails /></ProtectedRoute>} />
//       </Routes>
      
//     </Router>
//   );
// }

// export default App;
// import React from "react";
// import ForwardedTests from "./components/ForwardedTests.jsx";

// function App() {
//   return <ForwardedTests />;
// }
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import MyTests from "./components/MyTests";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Route */}
        <Route
          path="/my-tests"
          element={
            <ProtectedRoute>
              <MyTests />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}


