import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 🔥 Firebase
import { db } from '../firebase';
import { doc, updateDoc, onSnapshot } from 'firebase/firestore';

// 🔥 Auth
import { AuthContext } from '../context/AuthContext';

const CommentSection = ({ blogId }) => {
  const { user } = useContext(AuthContext);

  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  // 🔥 Realtime fetch
  useEffect(() => {
    const ref = doc(db, 'blogs', blogId);

    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setComments(data.comments || []);
      }
      setLoading(false);
    });

    return () => unsub();
  }, [blogId]);

  // ➕ Add comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newComment.trim()) return;
    if (!user) return alert('Login required');

    try {
      const ref = doc(db, 'blogs', blogId);

      const newEntry = {
        text: newComment,
        userName: user.displayName || 'User',
        userId: user.uid,
        createdAt: new Date(),
      };

      await updateDoc(ref, {
        comments: [...comments, newEntry],
      });

      setNewComment('');
    } catch (err) {
      console.error(err);
      alert('Failed to post comment');
    }
  };

  return (
    <motion.div
      className="mt-10 p-6 
      bg-white/5 backdrop-blur-xl border border-white/10 
      rounded-2xl shadow-xl text-white"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* 🔥 HEADER */}
      <motion.h2
        className="text-xl font-semibold mb-6 flex items-center gap-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        💬 Comments ({comments.length})
      </motion.h2>

      {/* 🗨️ COMMENTS LIST */}
      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scroll">

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : comments.length === 0 ? (
          <p className="text-center text-gray-500 italic">
            No comments yet 😶
          </p>
        ) : (
          <AnimatePresence>
            {comments.map((c, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex gap-3 p-4 rounded-xl 
                bg-white/5 border border-white/10"
              >

                {/* 👤 AVATAR */}
                <div className="w-9 h-9 rounded-full bg-[#10B981] flex items-center justify-center font-bold text-sm">
                  {c.userName?.charAt(0).toUpperCase() || 'U'}
                </div>

                {/* 💬 TEXT */}
                <div className="flex-1">

                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-[#10B981]">
                      {c.userName}
                    </p>

                    <span className="text-xs text-gray-500">
                      {c.createdAt
                        ? new Date(c.createdAt).toLocaleDateString()
                        : ''}
                    </span>
                  </div>

                  <p className="text-sm text-gray-300 mt-1">
                    {c.text}
                  </p>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}

      </div>

      {/* ➕ INPUT */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl 
          bg-[#020617] border border-white/10 
          text-white placeholder-gray-500 
          focus:ring-2 focus:ring-[#10B981] outline-none"
        />

        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 rounded-xl 
          bg-[#10B981] hover:bg-[#059669] 
          text-white font-medium transition"
        >
          Post 🚀
        </motion.button>
      </form>

      {/* 🎨 SCROLLBAR */}
      <style>
        {`
          .custom-scroll::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scroll::-webkit-scrollbar-thumb {
            background: #10B981;
            border-radius: 10px;
          }
        `}
      </style>

    </motion.div>
  );
};

export default CommentSection;