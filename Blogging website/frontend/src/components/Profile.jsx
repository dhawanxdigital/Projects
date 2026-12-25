import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// 🔥 Firebase
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

// 🔥 Auth
import { AuthContext } from '../context/AuthContext';

// 🎬 Lottie
import Lottie from "lottie-react";
import profileAnimation from "../assets/profile.json";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch {
      alert('Logout failed');
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-[#4EA685] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen px-4 py-10 bg-gradient-to-br from-[#e0f7f4] via-white to-[#f0fbf8]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* 👤 LEFT PROFILE CARD */}
        <motion.div
          className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-xl p-6 sm:p-10 text-center"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {/* 🟢 Avatar */}
          <motion.div
            className="flex justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#4EA685] to-[#57B894] flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user.displayName?.charAt(0).toUpperCase() || 'U'}
            </div>
          </motion.div>

          {/* 🧑 Name */}
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#4EA685] to-[#57B894] bg-clip-text text-transparent">
            {user.displayName || 'User'}
          </h1>

          <p className="text-gray-500 mt-1">{user.email}</p>

          {/* 📋 Info Cards */}
          <div className="mt-8 space-y-4 text-left">
            <div className="bg-white/70 border p-4 rounded-xl shadow-sm">
              <span className="text-xs text-gray-500">User ID</span>
              <p className="font-semibold text-[#4EA685] text-xs break-all">
                {user.uid}
              </p>
            </div>

            <div className="bg-white/70 border p-4 rounded-xl shadow-sm">
              <span className="text-xs text-gray-500">Account Status</span>
              <p className="font-semibold text-green-500">
                Active ✅
              </p>
            </div>
          </div>

          {/* 🚪 Logout */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="mt-8 w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl shadow-md hover:from-red-600 hover:to-red-700 transition-all"
          >
            🚪 Logout
          </motion.button>
        </motion.div>

        {/* 🎬 RIGHT LOTTIE */}
        <motion.div
          className="hidden md:flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-full max-w-md"
          >
            <Lottie animationData={profileAnimation} loop />
          </motion.div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Profile;