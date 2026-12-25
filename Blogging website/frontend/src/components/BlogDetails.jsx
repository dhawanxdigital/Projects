import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CommentSection from './CommentSection';

// 🔥 Firebase Context
import { AuthContext } from '../context/AuthContext';

// 🔥 Firestore
import { db } from '../firebase';
import { doc, getDoc, deleteDoc, updateDoc } from 'firebase/firestore';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);

  // 🔥 Fetch blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const docRef = doc(db, 'blogs', id);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
          const data = snap.data();

          setBlog({ id: snap.id, ...data });
          setLikeCount(data.likes?.length || 0);

          if (user && data.likes?.includes(user.uid)) {
            setLiked(true);
          }
        } else {
          setBlog(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, user]);

  // ❤️ Like
  const handleLike = async () => {
    if (!user) return alert('Login required');

    try {
      const ref = doc(db, 'blogs', id);
      let updatedLikes = blog.likes || [];

      if (liked) {
        updatedLikes = updatedLikes.filter(uid => uid !== user.uid);
        setLikeCount(prev => prev - 1);
      } else {
        updatedLikes.push(user.uid);
        setLikeCount(prev => prev + 1);
      }

      await updateDoc(ref, { likes: updatedLikes });
      setLiked(!liked);
    } catch (err) {
      console.error(err);
    }
  };

  // 🗑 Delete
  const handleDelete = async () => {
    if (!window.confirm('Delete this blog?')) return;

    try {
      await deleteDoc(doc(db, 'blogs', id));
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  // ⏳ Loading
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#020617]">
        <div className="w-10 h-10 border-4 border-[#22C55E] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // ❌ Not found
  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-red-400">
        Blog not found
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-[#020617] text-white px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-4xl mx-auto">

        {/* 🔙 BACK */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-gray-400 hover:text-white transition"
        >
          ← Back
        </button>

        {/* 🧊 CARD */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >

          {/* 🖼 IMAGE */}
          {blog.image && (
            <motion.img
              src={blog.image}
              alt="blog"
              className="w-full max-h-[400px] object-contain bg-black"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
            />
          )}

          {/* 📦 CONTENT */}
          <div className="p-6 sm:p-8">

            {/* 📝 TITLE */}
            <motion.h1
              className="text-3xl sm:text-4xl font-bold leading-tight"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              {blog.title}
            </motion.h1>

            {/* ✍️ META */}
            <p className="text-gray-400 text-sm mt-2 mb-6">
              By <span className="text-white">{blog.authorName || 'Unknown'}</span> •{' '}
              {blog.createdAt?.toDate?.().toLocaleDateString() || ''}
            </p>

            {/* 📄 CONTENT */}
            <motion.div
              className="prose prose-invert max-w-none mb-8"
              dangerouslySetInnerHTML={{ __html: blog.content }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />

            {/* ❤️ ACTIONS */}
            <div className="flex gap-4 flex-wrap">

              <motion.button
                onClick={handleLike}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-xl text-sm font-medium shadow transition ${
                  liked
                    ? 'bg-[#065F46]'
                    : 'bg-[#10B981] hover:bg-[#059669]'
                }`}
              >
                ❤️ {likeCount}
              </motion.button>

              {/* 🗑 DELETE */}
              {user && user.uid === blog.authorId && (
                <motion.button
                  onClick={handleDelete}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm"
                >
                  Delete
                </motion.button>
              )}

            </div>

          </div>
        </motion.div>

        {/* 💬 COMMENTS */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <CommentSection blogId={id} comments={blog.comments || []} />
        </motion.div>

      </div>
    </motion.div>
  );
};

export default BlogDetails;