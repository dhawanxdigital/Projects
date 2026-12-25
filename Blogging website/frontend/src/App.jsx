import React, { useContext, useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  useNavigate
} from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import Header from './components/Header';
import Home from './pages/Home';
import CreateBlog from './pages/CreateBlog';
import EditBlog from './pages/EditBlog';
import BlogDetails from './components/BlogDetails';
import Profile from './components/Profile';
import AdminDashboard from './components/AdminDashboard';
import Auth from './components/Auth';
import MyBlogs from './pages/MyBlogs';
import AllBlogs from './pages/AllBlogs';
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import About from "./pages/About";

// 🔥 Firebase
import { db } from './firebase';
import { doc, onSnapshot } from 'firebase/firestore';

// 🔥 Auth Context
import { AuthContext } from './context/AuthContext';


// ==============================
// 🔒 Protected Route
// ==============================
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/auth" replace />;

  return children;
};


// ==============================
// 👑 Admin Route
// ==============================
const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
      const data = docSnap.data();

      setRole(data?.role?.trim().toLowerCase());
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  if (!user) return <Navigate to="/auth" />;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-10 h-10 border-4 border-[#4EA685] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};


// ==============================
// 📄 App Content
// ==============================
function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [role, setRole] = useState(null);

  useEffect(() => {
    if (!user) {
      setRole(null);
      return;
    }

    const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
      const data = docSnap.data();
      const r = data?.role?.trim().toLowerCase();

      setRole(r);

      // ✅ 🔥 AUTO REDIRECT ADMIN
      if (r === "admin" && location.pathname === "/") {
        navigate("/admin");
      }
    });

    return () => unsub();
  }, [user, location.pathname, navigate]);

  const isAdminPage = location.pathname.startsWith("/admin");
  const isAuthPage = location.pathname.startsWith("/auth");

  // ✅ Hide header only for admin dashboard
  const showHeader = !isAuthPage && !(isAdminPage && role === "admin");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#f0fbf8] via-white to-[#e0f7f4]">

      {/* 🔝 Header */}
      {showHeader && <Header />}

      <main className="flex-grow overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <Routes location={location}>

              {/* 🌍 Public */}
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/blog/:id" element={<BlogDetails />} />
              <Route path="/about" element={<About />} />

              {/* 🔐 Protected */}
              <Route path="/create" element={<ProtectedRoute><CreateBlog /></ProtectedRoute>} />
              <Route path="/edit/:id" element={<ProtectedRoute><EditBlog /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/my-blogs" element={<ProtectedRoute><MyBlogs /></ProtectedRoute>} />
              <Route path="/blogs" element={<AllBlogs />} />
              <Route path="/contact" element={<Contact />} />

              {/* 👑 Admin */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

              {/* ❌ Fallback */}
              <Route path="*" element={<Navigate to="/" />} />

            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}


// ==============================
// 🚀 App Wrapper
// ==============================
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}