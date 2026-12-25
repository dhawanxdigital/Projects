import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";

const heroImages = [
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a"
];

export default function Home() {
  const navigate = useNavigate();
  const [bgIndex, setBgIndex] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  // 🎬 Background slider
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✨ Cursor glow
  useEffect(() => {
    const move = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="bg-[#020617] text-white relative overflow-hidden">

      {/* ✨ Cursor Glow */}
      <div
        className="pointer-events-none fixed w-[300px] h-[300px] rounded-full blur-[120px] bg-[#22C55E]/20 z-0"
        style={{
          left: cursor.x - 150,
          top: cursor.y - 150,
        }}
      />

      {/* 🔥 HERO */}
      <section className="relative h-[75vh] flex items-center justify-center">

        <motion.img
          key={bgIndex}
          src={heroImages[bgIndex]}
          className="absolute w-full h-full object-cover"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-[#020617]/90"></div>

        <div className="relative z-10 text-center max-w-3xl px-4">

          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="bg-gradient-to-r from-[#22C55E] to-[#38BDF8] bg-clip-text text-transparent">
              Share Your Voice
            </span>
            <br />
            With The World
          </motion.h1>

          <motion.p
            className="text-gray-300 mt-6 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Create blogs, grow your audience, and build your identity.
          </motion.p>

          <motion.div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => navigate('/create')}
              className="px-8 py-3 bg-[#22C55E] text-black font-semibold rounded-full hover:scale-105 transition"
            >
              Start Writing ✍️
            </button>

            <button
              onClick={() => navigate('/blogs')}
              className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition"
            >
              See Latest Blogs →
            </button>
          </motion.div>

        </div>
      </section>

      {/* 🌍 PLATFORM INFO */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">

        <h2 className="text-3xl font-bold mb-6">
          A Platform Built for Creators
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto">
          Write freely, publish instantly, and connect with readers globally.
          This platform helps you grow your voice and build your audience.
        </p>

      </section>

      {/* 🔥 FEATURES */}
      <section className="max-w-6xl mx-auto px-4 pb-20 grid md:grid-cols-3 gap-6">

        {[
          {
            title: "📝 Easy Writing",
            desc: "Simple editor to create blogs quickly."
          },
          {
            title: "🌍 Global Reach",
            desc: "Your blogs can reach readers worldwide."
          },
          {
            title: "💬 Engagement",
            desc: "Interact through likes and comments."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur"
          >
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-gray-400 mt-2 text-sm">{item.desc}</p>
          </motion.div>
        ))}

      </section>

      {/* 🚀 CTA */}
      <section className="text-center py-20">

        <h2 className="text-3xl font-bold">
          Ready to share your story?
        </h2>

        <button
          onClick={() => navigate('/create')}
          className="mt-6 px-8 py-3 bg-[#22C55E] text-black rounded-full hover:scale-105 transition"
        >
          Create Your First Blog
        </button>

      </section>

    </div>
  );
}