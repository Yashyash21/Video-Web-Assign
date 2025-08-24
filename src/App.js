
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import Upload from "./pages/Upload";
import Videos from "./pages/Videos";
import axios from "axios";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [videos, setVideos] = useState([]);

  // Fetch videos when logged in
  useEffect(() => {
    if (token) {
      (async () => {
        try {
          const r = await axios.get("http://127.0.0.1:8000/api/videos", {
            headers: { Authorization: `Bearer ${token}` }
          });
          setVideos(r.data);
        } catch (err) {
          console.error("Failed to fetch videos:", err);
        }
      })();
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setVideos([]); // clear videos when logged out
  };

  return (
    <Router>
      <div className="container my-4">
        <h1 className="text-center mb-4 text-primary">🎥 Video App</h1>

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light rounded shadow-sm mb-4">
          <div className="container-fluid">
            <Link className="navbar-brand fw-bold" to="/">VideoApp</Link>
            <div>
              {!token ? (
                <>
                  <Link to="/signup" className="btn btn-outline-primary me-2">Signup</Link>
                  <Link to="/login" className="btn btn-primary">Login</Link>
                </>
              ) : (
                <button onClick={logout} className="btn btn-danger">Logout</button>
              )}
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          {!token ? (
            <>
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/login" element={<LoginPage setToken={setToken} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          ) : (
            <>
              <Route
                path="/"
                element={
                  <>
                    {/* Pass setVideos so Upload can update list */}
                    <Upload token={token} videos={videos} setVideos={setVideos} />
                    <hr />
                    <Videos token={token} videos={videos} />
                  </>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
}
