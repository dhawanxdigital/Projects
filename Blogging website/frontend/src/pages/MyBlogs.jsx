import React, { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

// 🔥 Firebase
import { db } from '../firebase';
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  
} from 'firebase/firestore';

// 🔐 Auth
import { AuthContext } from '../context/AuthContext';

const MyBlogs = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch user blogs (LATEST FIRST)
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "blogs"),
      where("authorId", "==", user.uid),
      
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setBlogs(data);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  // 🗑 Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog permanently?")) return;

    try {
      await deleteDoc(doc(db, "blogs", id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  // 🧠 Clean HTML
  const stripHTML = (html) => {
    return html?.replace(/<[^>]+>/g, '') || '';
  };

  // ⏳ Loading
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#020617]">
        <div className="w-10 h-10 border-4 border-[#10B981] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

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

        {/* 🔥 Header */}
        <motion.div
          className="mb-10 flex flex-col sm:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">
              My Blogs ✍️
            </h1>
            <p className="text-gray-400 mt-1 text-sm">
              Manage your content & track your posts
            </p>
          </div>

          <button
            onClick={() => navigate('/create')}
            className="px-5 py-2 bg-[#10B981] rounded-full hover:scale-105 transition shadow-lg"
          >
            + New Blog
          </button>
        </motion.div>

        {/* ❌ Empty State */}
        {blogs.length === 0 ? (
          <motion.div
            className="text-center mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-xl font-semibold text-gray-300">
              No blogs yet 😕
            </h2>

            <p className="text-gray-500 mt-2">
              Start writing your first blog and share your ideas 🚀
            </p>

            <button
              onClick={() => navigate('/create')}
              className="mt-6 px-6 py-2 bg-[#10B981] rounded-full hover:scale-105 transition"
            >
              Create First Blog
            </button>
          </motion.div>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {blogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="group bg-white/5 backdrop-blur border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition flex flex-col"
              >

                {/* 🖼 Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image || '/fallback.jpg'}
                    alt={blog.title}
                    onError={(e) => (e.target.src = '/fallback.jpg')}
                    className="w-full h-44 object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Category */}
                  {blog.category && (
                    <span className="absolute top-3 left-3 bg-[#10B981] text-white text-xs px-3 py-1 rounded-full shadow">
                      {blog.category}
                    </span>
                  )}
                </div>

                {/* 📄 Content */}
                <div className="p-4 flex flex-col flex-grow">

                  <h2 className="text-lg font-semibold line-clamp-2 group-hover:text-[#10B981] transition">
                    {blog.title}
                  </h2>

                  <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                    {stripHTML(blog.content).slice(0, 90)}...
                  </p>

                  {/* 🔽 Actions */}
                  <div className="mt-auto pt-4 flex justify-between items-center">

                    <Link
                      to={`/blog/${blog.id}`}
                      className="text-sm text-[#10B981] hover:underline"
                    >
                      View →
                    </Link>

                    <div className="flex gap-3 text-sm opacity-70 group-hover:opacity-100 transition">

                      <Link
                        to={`/edit/${blog.id}`}
                        className="text-yellow-400 hover:underline"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(blog.id)}
                        className="text-red-400 hover:underline"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MyBlogs;