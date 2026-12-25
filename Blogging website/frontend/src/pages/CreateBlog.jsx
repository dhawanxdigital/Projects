import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BlogEditor from '../components/BlogEditor';

// 🔥 Firebase
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// 🔥 Auth
import { AuthContext } from '../context/AuthContext';

// 🎬 Lottie
import Lottie from "lottie-react";
import createAnimation from "../assets/create-blog.json";

export default function CreateBlog() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (blogData) => {
    // ✅ Trim validation (important)
    if (!blogData.title?.trim() || !blogData.content?.trim()) {
      alert('Please enter a title and content.');
      return;
    }

    if (!user) {
      alert('Please login first');
      return;
    }

    try {
      setSubmitting(true);

      const docRef = await addDoc(collection(db, 'blogs'), {
        title: blogData.title.trim(),
        content: blogData.content.trim(),
        category: blogData.category || '',
        image: blogData.image || '',

        authorId: user.uid,
        authorName: user.displayName || 'User',

        likes: [],
        comments: [],

        createdAt: serverTimestamp(),
      });

      alert('🚀 Blog published successfully!');
      navigate(`/blog/${docRef.id}`);

    } catch (err) {
      console.error(err);
      alert('❌ Failed to publish blog');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-[#020617] text-white px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* ✍️ LEFT */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 sm:p-10"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >

          {/* 🔥 Header */}
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              Create Your Blog ✍️
            </h1>

            <p className="text-gray-400 mt-2">
              Share your ideas, build your audience, and grow your voice 🚀
            </p>
          </div>

          {/* ✨ Editor */}
          <div className="relative z-10">
            <BlogEditor onSubmit={handleCreate} />
          </div>

          {/* ⏳ Loading */}
          {submitting && (
            <motion.div
              className="mt-6 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-6 h-6 border-4 border-[#22C55E] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 text-sm">
                Publishing your blog...
              </p>
            </motion.div>
          )}

        </motion.div>

        {/* 🎬 RIGHT SIDE */}
        <motion.div
          className="hidden md:flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-full max-w-md"
          >
            <Lottie animationData={createAnimation} loop />
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
}