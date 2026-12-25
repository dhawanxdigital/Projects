import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import BlogEditor from '../components/BlogEditor';

// 🔥 Firebase
import { db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

// 🔥 Auth
import { AuthContext } from '../context/AuthContext';

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 Fetch blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);

        const docRef = doc(db, 'blogs', id);
        const snap = await getDoc(docRef);

        if (!snap.exists()) throw new Error('Blog not found');

        const data = snap.data();

        // 🔐 Check owner
        if (user && data.authorId !== user.uid) {
          alert('Unauthorized');
          navigate('/');
          return;
        }

        setInitialData({
          title: data.title,
          content: data.content,
          category: data.category || '',
          image: data.image || '',
        });

      } catch (err) {
        console.error(err);
        setError('Failed to load blog');
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchBlog();
  }, [id, user, navigate]);

  // 🔥 Update blog
  const handleUpdate = async (updatedBlog) => {
    try {
      const docRef = doc(db, 'blogs', id);

      await updateDoc(docRef, {
        title: updatedBlog.title,
        content: updatedBlog.content,
        category: updatedBlog.category || '',
        image: updatedBlog.image || '',
      });

      alert('✅ Blog updated successfully');
      navigate(`/blog/${id}`);

    } catch (err) {
      console.error(err);
      alert('❌ Update failed');
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-[#020617] text-white px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-5xl mx-auto">

        {/* 🔙 BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-gray-400 hover:text-white transition"
        >
          ← Back
        </button>

        {/* 🧊 CARD */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 sm:p-10"
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
        >

          {/* 🔥 HEADER */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              Edit Your Blog ✏️
            </h1>

            <p className="text-gray-400 mt-2 text-sm">
              Update your content and improve your story 🚀
            </p>
          </motion.div>

          {/* ⏳ LOADING */}
          {loading && (
            <div className="flex flex-col items-center py-12">
              <div className="w-10 h-10 border-4 border-[#22C55E] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 mt-3 text-sm">Loading blog...</p>
            </div>
          )}

          {/* ❌ ERROR */}
          {!loading && error && (
            <div className="text-center py-10">
              <p className="text-red-400">{error}</p>
            </div>
          )}

          {/* ✨ EDITOR */}
          {!loading && !error && initialData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <BlogEditor
                onSubmit={handleUpdate}
                initialData={initialData}
              />
            </motion.div>
          )}

        </motion.div>
      </div>
    </motion.div>
  );
}