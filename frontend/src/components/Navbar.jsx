import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">VulnTracker</Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-gray-600">{user.email}</span>
              <button onClick={logout} className="px-3 py-1.5 rounded-xl bg-gray-900 text-white">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1.5 rounded-xl bg-gray-900 text-white">Login</Link>
              <Link to="/register" className="px-3 py-1.5 rounded-xl border">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
