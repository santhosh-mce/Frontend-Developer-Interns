import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute, { PublicRoute } from "./components/ProtectedRoute";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  }

  function Button({ linkpath, name }) {
    return (
      <Link
        to={linkpath}
        className="px-3 py-1 rounded-lg hover:bg-white/70 transition-all shadow-sm"
      >
        {name}
      </Link>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      <header className="backdrop-blur-md bg-white/50 border-b border-white/30 shadow-lg p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-wide bg-clip-text text-transparent bg-linear-to-r from-purple-600 to-blue-600">
          Bajarangs Task
        </div>

        <nav className="space-x-4 text-sm font-medium">
          {!user?.name ? (
            <>
              <Button linkpath="/login" name="Login" />
              <Button linkpath="/register" name="Register" />
            </>
          ) : (
            <div className="flex justify-between items-center gap-5">
              <h2 className="text-2xl font-bold tracking-tight text-gray-800">
                {user.name}
              </h2>
              <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </header>

      <main className="p-6">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Public pages */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
