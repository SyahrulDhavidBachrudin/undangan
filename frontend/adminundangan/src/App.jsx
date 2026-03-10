import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Client from "./pages/client";
import User from "./pages/user";
import Guest from "./pages/guest";

function App() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedRole = localStorage.getItem("userRole") || sessionStorage.getItem("userRole");
    setRole(savedRole);
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>; // ⏳ Sambil tunggu role dibaca

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/client"
        element={role === "client" ? <Client /> : <Navigate to="/" />}
      />
      <Route
        path="/user"
        element={role === "user" ? <User /> : <Navigate to="/" />}
      />
      <Route
        path="/guest"
        element={
          role === "client" || role === "user" ? <Guest /> : <Navigate to="/" />
        }
      />

      {/* Redirect semua rute tidak valid ke login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;