import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

// 🔥 Firebase
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

// 🔐 Auth
import { AuthContext } from '../context/AuthContext';

const NavLink = ({ to, label, onClick, active }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`relative text-sm font-medium transition ${active ? 'text-[#10B981]' : 'text-gray-300 hover:text-white'
      }`}
  >
    {label}
    <span className={`absolute left-0 -bottom-1 h-[2px] transition-all ${active ? 'w-full bg-[#10B981]' : 'w-0 group-hover:w-full bg-[#10B981]'
      }`} />
  </Link>
);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useContext(AuthContext);
  const [role, setRole] = useState(null);
  const [loadingRole, setLoadingRole] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 Fetch role
  useEffect(() => {
    if (!user) {
      setRole(null);
      setLoadingRole(false);
      return;
    }

    const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
      setRole(docSnap.data()?.role || "user");
      setLoadingRole(false);
    });

    return () => unsub();
  }, [user]);

  // 🔐 Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigate('/');
    } catch {
      alert('Logout failed');
    }
  };

  // 🧠 NAV LINKS
  const renderLinks = (isMobile = false) => {
    const closeMenu = () => isMobile && setMenuOpen(false);

    // 👑 ADMIN
    if (role === "admin") {
      return (
        <NavLink
          to="/admin"
          label="Dashboard"
          onClick={closeMenu}
          active={location.pathname === "/admin"}
        />
      );
    }

    // 👤 USER
    return (
      <>
        <NavLink to="/" label="Home" onClick={closeMenu} active={location.pathname === "/"} />
        <NavLink to="/about" label="About" />
        {user && <NavLink to="/create" label="Create" onClick={closeMenu} active={location.pathname === "/create"} />}
        {user && <NavLink to="/my-blogs" label="My Blogs" onClick={closeMenu} active={location.pathname === "/my-blogs"} />}
        {user && <NavLink to="/profile" label="Profile" onClick={closeMenu} active={location.pathname === "/profile"} />}
        <NavLink to="/contact" label="Contact" />
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 
    bg-[#020617]/80 backdrop-blur-xl border-b border-white/10">

      <div className="flex justify-between items-center max-w-6xl mx-auto px-4 py-3">

        {/* 🔥 LOGO */}
        <Link
          to="/"
          className="text-xl font-bold tracking-wide"
        >
          <span className="text-white">My</span>
          <span className="text-[#10B981]">Blog</span>
        </Link>

        {/* 📱 MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden text-2xl text-white"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* 💻 DESKTOP NAV */}
        <nav className="hidden sm:flex items-center gap-8">

          {!loadingRole && renderLinks(false)}

          {user ? (
            <div className="flex items-center gap-3 ml-4">

              {/* 👤 Avatar */}
              <img
                src={`https://i.pravatar.cc/40?u=${user.email}`}
                alt="avatar"
                className="w-9 h-9 rounded-full border border-white/20"
              />

              {/* 👋 Name */}
              <span className="text-sm text-gray-300 hidden md:block">
                {user.displayName || 'User'}
              </span>

              {/* 🚪 Logout */}
              <button
                onClick={handleLogout}
                className="px-3 py-1 text-sm rounded-lg 
                bg-red-500 hover:bg-red-600 text-white transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-1.5 rounded-lg 
              bg-[#10B981] hover:bg-[#059669] text-white text-sm"
            >
              Login
            </Link>
          )}

        </nav>
      </div>

      {/* 📱 MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="sm:hidden px-4 pb-4 flex flex-col gap-4 
            bg-[#020617] border-t border-white/10"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >

            {!loadingRole && renderLinks(true)}

            {user ? (
              <button
                onClick={handleLogout}
                className="text-left text-red-400 font-medium mt-2"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="text-[#10B981] font-medium"
              >
                Login
              </Link>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}