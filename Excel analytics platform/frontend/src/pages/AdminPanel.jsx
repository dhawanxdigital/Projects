import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { auth } from "../firebase";

const API_URL = "http://localhost:5000/api";

const AdminPanel = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";

    if (timestamp.seconds)
      return new Date(timestamp.seconds * 1000).toLocaleString();

    if (timestamp._seconds)
      return new Date(timestamp._seconds * 1000).toLocaleString();

    return new Date(timestamp).toLocaleString();
  };

  useEffect(() => {
    // ✅ WAIT for Firebase auth properly
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setLoading(false);
        setAuthChecked(true);
        return;
      }

      try {
        const token = await user.getIdToken();

        const res = await fetch(`${API_URL}/admin/overview`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error("Admin fetch error:", error);
      } finally {
        setLoading(false);
        setAuthChecked(true);
      }
    });

    return () => unsubscribe();
  }, []);

  // 🔄 While auth + data loading
  if (!authChecked || loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]">
        <p className="text-gray-700 animate-pulse text-lg">
          Loading Admin Dashboard...
        </p>
      </div>
    );
  }

  // ❌ Safety fallback
  if (!data) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-gray-600">No admin data available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-10 bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1]">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-semibold text-center text-gray-800 mb-10"
      >
        Admin Dashboard
      </motion.h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        {[
          {
            label: "Total Users",
            value: data.totalUsers,
            color: "bg-blue-100 text-blue-700",
          },
          {
            label: "Total Uploads",
            value: data.totalUploads,
            color: "bg-green-100 text-green-700",
          },
          {
            label: "Total Charts",
            value: data.totalCharts,
            color: "bg-yellow-100 text-yellow-700",
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            className="bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-md border border-gray-300 text-center"
          >
            <h2 className={`text-2xl font-bold ${card.color}`}>
              {card.value}
            </h2>
            <p className="text-gray-600 text-sm">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Data Sections */}
      {[
        { title: "Users", list: data.users, fields: ["email", "role"] },
        { title: "Uploads", list: data.uploads, fields: ["userId"] },
        { title: "Charts", list: data.charts, fields: ["userId", "chartType"] },
      ].map((section, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto mb-10 bg-white/70 backdrop-blur-md p-6 rounded-xl shadow-md border border-gray-300"
        >
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            {section.title}
          </h2>

          {section.list?.length === 0 ? (
            <p className="text-gray-500">No data found.</p>
          ) : (
            section.list.map((item) => (
              <div key={item.id} className="border-b py-2 text-sm text-gray-700">
                {section.fields.map((f) => (
                  <p key={f}>
                    <strong>{f}:</strong> {item[f]}
                  </p>
                ))}
                <p>
                  <strong>Date:</strong>{" "}
                  {formatDate(item.createdAt)}
                </p>
              </div>
            ))
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default AdminPanel;