import React, { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

// 🔥 Firebase
import { db, auth } from '../firebase';
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  getDoc
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';

// 🔐 Auth
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingAdmin, setCheckingAdmin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // 🔐 CHECK ADMIN
  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        setCheckingAdmin(false);
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));
      setIsAdmin(snap.exists() && snap.data().role === "admin");
      setCheckingAdmin(false);
    };

    checkAdmin();
  }, [user]);

  // 📡 FETCH DATA
  useEffect(() => {
    if (!isAdmin) return;

    const unsubBlogs = onSnapshot(collection(db, "blogs"), (snap) => {
      setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    const unsubUsers = onSnapshot(collection(db, "users"), (snap) => {
      setUsers(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubBlogs();
      unsubUsers();
    };
  }, [isAdmin]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete blog?")) return;
    await deleteDoc(doc(db, "blogs", id));
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/auth");
  };

  if (checkingAdmin) return <Loader text="Checking access..." />;
  if (!isAdmin) return <Denied />;
  if (loading) return <Loader text="Loading dashboard..." />;

  return (
    <motion.div
      className="min-h-screen bg-[#020617] text-white px-4 py-10 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >

      {/* ✨ Glow */}
      <div className="absolute w-[400px] h-[400px] bg-[#10B981]/20 blur-[120px] top-10 left-10 rounded-full" />
      <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-[120px] bottom-10 right-10 rounded-full" />

      <div className="max-w-6xl mx-auto">

        {/* 🔥 HEADER */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard 👑</h1>
            <p className="text-gray-400 text-sm mt-1">
              Manage platform data
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-500 rounded-lg hover:scale-105 transition"
          >
            Logout
          </button>
        </div>

        {/* 📊 STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <Stat label="Blogs" value={posts.length} />
          <Stat label="Users" value={users.length} />
          <Stat
            label="Likes"
            value={posts.reduce((a, p) => a + (p.likes?.length || 0), 0)}
          />
        </div>

        {/* 📦 PANELS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* BLOGS PANEL */}
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-5 shadow-lg">
            <h2 className="font-semibold mb-4 text-lg">📝 Blogs</h2>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {posts.map(post => (
                <motion.div
                  key={post.id}
                  whileHover={{ x: 5 }}
                  className="flex justify-between items-center bg-white/5 p-3 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{post.title}</p>
                    <p className="text-xs text-gray-400">{post.authorName}</p>
                  </div>

                  <div className="flex gap-3 text-sm">
                    <Link to={`/blog/${post.id}`} className="text-[#10B981]">
                      View
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* USERS PANEL */}
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-5 shadow-lg">
            <h2 className="font-semibold mb-4 text-lg">👥 Users</h2>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {users.map(u => (
                <motion.div
                  key={u.id}
                  whileHover={{ x: 5 }}
                  className="flex justify-between items-center bg-white/5 p-3 rounded-lg"
                >
                  <div>
                    <p>{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      u.role === "admin"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-gray-500/20 text-gray-300"
                    }`}
                  >
                    {u.role || "user"}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

// 🔹 Loader
const Loader = ({ text }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-[#020617] text-white">
    <div className="w-10 h-10 border-4 border-[#10B981] border-t-transparent rounded-full animate-spin"></div>
    <p className="mt-3 text-gray-400">{text}</p>
  </div>
);

// 🔹 Denied
const Denied = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#020617]">
    <p className="text-red-500 text-lg font-semibold">
      Access Denied ❌
    </p>
  </div>
);

// 🔹 Stat Card
const Stat = ({ label, value }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white/5 backdrop-blur border border-white/10 p-6 rounded-2xl text-center shadow"
  >
    <p className="text-gray-400 text-sm">{label}</p>
    <h2 className="text-3xl font-bold text-[#10B981] mt-1">{value}</h2>
  </motion.div>
);

export default AdminDashboard;