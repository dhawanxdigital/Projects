import React, { useEffect, useState, useCallback } from "react";
import { auth } from "../firebase";
import { motion } from "framer-motion";

const API_URL = "http://localhost:5000/api";

/* SAFE DATE FORMATTER */
const formatDate = (timestamp) => {
  if (!timestamp) return "Unknown";

  if (timestamp.seconds)
    return new Date(timestamp.seconds * 1000).toLocaleString();

  if (timestamp._seconds)
    return new Date(timestamp._seconds * 1000).toLocaleString();

  return new Date(timestamp).toLocaleString();
};

const UploadHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = async () => {
    const user = auth.currentUser;
    if (!user) return null;
    return await user.getIdToken();
  };

  // 🔥 FIXED WITH useCallback
  const fetchHistory = useCallback(async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await fetch(`${API_URL}/excel/history`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setHistory(data.history || []);
      }
    } catch (error) {
      console.error("Failed to fetch upload history:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]); // ✅ warning gone

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]">
        <p className="text-gray-700 animate-pulse text-lg">
          Loading Upload History...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-10 bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-semibold mb-10 text-center text-gray-800"
      >
        Upload History
      </motion.h1>

      {history.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {history.map((item, index) => (
            <motion.div
              key={item.id || index}
              whileHover={{ scale: 1.03, y: -3 }}
              className="bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-md border border-gray-300 transition"
            >
              <p className="text-sm text-gray-700">
                <span className="font-medium text-gray-800">
                  Uploaded At:
                </span>{" "}
                {formatDate(item.createdAt)}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                File ID: {item.id}
              </p>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <p className="text-center text-gray-500">
          No uploads found yet. Upload an Excel file first.
        </p>
      )}
    </div>
  );
};

export default UploadHistory;