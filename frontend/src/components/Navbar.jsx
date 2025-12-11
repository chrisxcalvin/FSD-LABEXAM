import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleTheme = () => document.documentElement.classList.toggle("dark");

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-extrabold tracking-wide text-indigo-600 dark:text-indigo-400">
        MemeHub
      </Link>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          🌙
        </button>

        {user ? (
          <>
            <Link to="/my-memes" className="font-medium hover:text-indigo-600">
              {user.username}
            </Link>
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="text-red-500 font-medium hover:underline"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-indigo-600 font-medium">Login</Link>
            <Link
              to="/register"
              className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
