import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Lottie from "lottie-react";

import uploadAnim from "../assets/lottie/upload.json";
import chartAnim from "../assets/lottie/chart.json";
import insightsAnim from "../assets/lottie/insights.json";
import historyAnim from "../assets/lottie/history.json";
import profileAnim from "../assets/lottie/profile.json";

const Dashboard = () => {

  const cards = [
    { title: 'Upload Excel', animation: uploadAnim, link: '/upload-excel' },
    { title: 'Chart History', animation: chartAnim, link: '/chart-history' },
    { title: 'Sales Insights', animation: insightsAnim, link: '/sales-insights' },
    { title: 'Upload History', animation: historyAnim, link: '/upload-history' },
    { title: 'User Profile', animation: profileAnim, link: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1] px-6 pt-28 pb-12 text-[#1e293b]">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl font-semibold text-center mb-14"
      >
        Excel Analytics Dashboard
      </motion.h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {cards.map((card, i) => (
          <Link to={card.link} key={i}>
            <motion.div
              whileHover={{ scale: 1.06, y: -6 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="bg-white/70 backdrop-blur-md rounded-xl shadow-md p-8 border border-gray-300 cursor-pointer text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="w-44 h-44 mx-auto mb-2">
                <Lottie animationData={card.animation} loop={true} />
              </div>

              <h2 className="text-lg font-medium mt-2 text-gray-700">
                {card.title}
              </h2>
            </motion.div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Dashboard;