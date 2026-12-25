import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaPenNib, FaGlobe, FaRocket } from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 py-16 relative overflow-hidden">

      {/* 🌟 Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-[#10B981]/20 blur-[120px] top-10 left-10 rounded-full" />
      <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-[120px] bottom-10 right-10 rounded-full" />

      <div className="max-w-6xl mx-auto space-y-20">

        {/* 🔥 HERO */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            About <span className="text-[#10B981]">MyBlog</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg">
            A modern blogging platform where anyone can write, share ideas,
            and build their digital presence — without limits.
          </p>
        </motion.div>

        {/* 🌍 STORY */}
        <motion.div
          className="grid md:grid-cols-2 gap-10 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>

            <p className="text-gray-400 mb-4">
              MyBlog was built with a simple idea — everyone has something valuable to say.
            </p>

            <p className="text-gray-400 mb-4">
              Whether you're a developer, traveler, student, or storyteller,
              this platform gives you the tools to share your voice with the world.
            </p>

            <p className="text-gray-400">
              No complexity. No barriers. Just write and publish.
            </p>
          </div>

          <motion.div
            className="bg-white/5 border border-white/10 rounded-2xl p-6"
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-xl font-semibold mb-3 text-[#10B981]">
              🚀 Vision
            </h3>
            <p className="text-gray-400">
              To become a global platform where creators grow their audience
              and ideas reach millions.
            </p>
          </motion.div>
        </motion.div>

        {/* ⚡ FEATURES */}
        <div className="grid md:grid-cols-4 gap-6">

          {[
            {
              icon: <FaPenNib />,
              title: "Easy Writing",
              desc: "Clean editor to write blogs effortlessly."
            },
            {
              icon: <FaGlobe />,
              title: "Global Reach",
              desc: "Share content worldwide instantly."
            },
            {
              icon: <FaUsers />,
              title: "Community",
              desc: "Engage with readers and creators."
            },
            {
              icon: <FaRocket />,
              title: "Growth",
              desc: "Build your personal brand online."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center"
            >
              <div className="text-2xl text-[#10B981] mb-3">
                {item.icon}
              </div>

              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
            </motion.div>
          ))}

        </div>

        {/* 📊 STATS */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <Stat number="100+" label="Blogs Published" />
          <Stat number="Growing" label="Community" />
          <Stat number="24/7" label="Platform Access" />
        </motion.div>

        {/* 💡 WHY US */}
        <motion.div
          className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Why Choose <span className="text-[#10B981]">MyBlog?</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Unlike traditional platforms, MyBlog focuses on simplicity,
            performance, and user experience — giving creators full freedom
            to express themselves.
          </p>
        </motion.div>

        {/* 🚀 CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2 className="text-3xl font-bold">
            Start your journey today 🚀
          </h2>

          <p className="text-gray-400 mt-2">
            Create, share, and grow your audience with MyBlog.
          </p>

          <a
            href="/create"
            className="inline-block mt-6 px-8 py-3 bg-[#10B981] rounded-full hover:scale-105 transition"
          >
            Create Your First Blog
          </a>
        </motion.div>

      </div>
    </div>
  );
}

// 🔹 STAT COMPONENT
const Stat = ({ number, label }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white/5 border border-white/10 p-6 rounded-2xl"
  >
    <h2 className="text-3xl font-bold text-[#10B981]">{number}</h2>
    <p className="text-gray-400 mt-1">{label}</p>
  </motion.div>
);