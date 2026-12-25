import React, { useEffect, useState, useCallback } from "react";
import { auth } from "../firebase";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const API_URL = "http://localhost:5000/api";

const formatDate = (timestamp) => {
  if (!timestamp) return "Unknown";

  if (timestamp.seconds)
    return new Date(timestamp.seconds * 1000).toLocaleString();

  if (timestamp._seconds)
    return new Date(timestamp._seconds * 1000).toLocaleString();

  return new Date(timestamp).toLocaleString();
};

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentUser = auth.currentUser;

  const getToken = async () => {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken();
  };

  // 🔥 FIXED with useCallback
  const fetchProfile = useCallback(async () => {
    try {
      const token = await getToken();

      if (!token) {
        toast.error("User not authenticated");
        setLoading(false);
        return;
      }

      const res = await fetch(`${API_URL}/users/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setProfile(data.user);
      } else {
        toast.error(data.message || "Failed to load profile");
      }
    } catch {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]); // ✅ warning gone

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 animate-pulse text-lg">
          Loading Profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-10 bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-semibold text-center text-gray-800 mb-10"
      >
        User Profile
      </motion.h2>

      {profile ? (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-md border border-gray-300 space-y-4"
        >
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500 font-medium">Email</span>
            <span className="text-gray-700">
              {profile.email || currentUser?.email}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500 font-medium">Role</span>
            <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm">
              {profile.role || "user"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Joined On</span>
            <span className="text-gray-700">
              {formatDate(profile.createdAt)}
            </span>
          </div>

        </motion.div>
      ) : (
        <p className="text-center text-gray-500">
          Unable to load profile.
        </p>
      )}
    </div>
  );
};

export default UserProfile;