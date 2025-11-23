import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Teams from "./pages/Teams";
import Register from "./pages/Register";
import "./styles/layout.css";

const isAuthenticated = () => !!localStorage.getItem("token");

function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        {isAuthenticated() && (
          <header className="topbar">
            <div className="topbar-left">
              <span className="app-title">Human Resource Management System</span>
            </div>
            <nav className="topbar-right">
              <Link to="/employees" className="nav-link">
                Employees
              </Link>
              <Link to="/teams" className="nav-link">
                Teams
              </Link>
              <button
                className="nav-btn logout-btn"
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
            </nav>
          </header>
        )}

        <main className="main-shell">
          <div className="content-card">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/employees"
                element={
                  <PrivateRoute>
                    <Employees />
                  </PrivateRoute>
                }
              />
              <Route
                path="/teams"
                element={
                  <PrivateRoute>
                    <Teams />
                  </PrivateRoute>
                }
              />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}
