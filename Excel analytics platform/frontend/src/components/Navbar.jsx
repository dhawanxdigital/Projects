import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const API_URL = "http://localhost:5000/api";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);

        const token = await currentUser.getIdToken();

        const res = await fetch(`${API_URL}/users/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setRole(data.user.role || "user");
      } else {
        setUser(null);
        setRole(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <nav className="w-full bg-[#1e293b] border-b border-gray-700 shadow-sm fixed top-0 z-50 text-gray-100">

      <div className="flex justify-between items-center px-6 py-4">

        {/* Brand */}
        <h1
          onClick={() => navigate(role === "admin" ? "/admin" : "/dashboard")}
          className="text-lg md:text-xl font-semibold text-gray-100 cursor-pointer"
        >
          Excel Analytics
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-sm items-center">

          {user && role === "user" && (
            <>
              <Link to="/dashboard" className="text-gray-300 hover:text-white transition">
                Dashboard
              </Link>

              <Link to="/upload-excel" className="text-gray-300 hover:text-white transition">
                Upload
              </Link>

              <Link to="/chart-history" className="text-gray-300 hover:text-white transition">
                Charts
              </Link>

              <Link to="/sales-insights" className="text-gray-300 hover:text-white transition">
                Insights
              </Link>
            </>
          )}

          {user && role === "admin" && (
            <Link to="/admin" className="text-gray-300 hover:text-white transition">
              Admin Panel
            </Link>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="bg-gray-700 text-gray-200 px-3 py-1 rounded hover:bg-gray-600 transition"
            >
              Logout
            </button>
          )}

          {!user && (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white transition">
                Login
              </Link>

              <Link to="/register" className="text-gray-300 hover:text-white transition">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-200"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1e293b] border-t border-gray-700 px-6 py-4 flex flex-col gap-4 text-sm">

          {user && role === "user" && (
            <>
              <Link to="/dashboard" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Dashboard
              </Link>

              <Link to="/upload-excel" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Upload
              </Link>

              <Link to="/chart-history" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Charts
              </Link>

              <Link to="/sales-insights" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Insights
              </Link>
            </>
          )}

          {user && role === "admin" && (
            <Link to="/admin" onClick={()=>setMenuOpen(false)} className="text-gray-300">
              Admin Panel
            </Link>
          )}

          {user && (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="bg-gray-700 text-gray-200 px-3 py-1 rounded"
            >
              Logout
            </button>
          )}

          {!user && (
            <>
              <Link to="/login" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Login
              </Link>

              <Link to="/register" onClick={()=>setMenuOpen(false)} className="text-gray-300">
                Register
              </Link>
            </>
          )}
        </div>
      )}

    </nav>
  );
};

export default Navbar;