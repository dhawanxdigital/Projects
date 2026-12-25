import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-gray-400 border-t border-white/10 mt-20">

      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10">

        {/* 🔥 BRAND */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold text-white">
            MyBlog
          </h2>

          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            A platform where anyone can write, share ideas, and grow their audience.
          </p>

          {/* 🌐 SOCIAL */}
          <div className="flex gap-4 mt-4 text-lg">
            <button className="hover:text-[#10B981] transition" aria-label="GitHub">
              <FaGithub />
            </button>
            <button className="hover:text-[#10B981] transition" aria-label="LinkedIn">
              <FaLinkedin />
            </button>
            <button className="hover:text-[#10B981] transition" aria-label="Twitter">
              <FaTwitter />
            </button>
          </div>
        </motion.div>

        {/* 🔗 QUICK LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-white font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="hover:text-[#10B981] transition">
              Home
            </Link>
            <Link to="/create" className="hover:text-[#10B981] transition">
              Create Blog
            </Link>
            <Link to="/my-blogs" className="hover:text-[#10B981] transition">
              My Blogs
            </Link>
            <Link to="/profile" className="hover:text-[#10B981] transition">
              Profile
            </Link>
          </div>
        </motion.div>

        {/* 📬 CONTACT / INFO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-white font-semibold mb-4">
            About Platform
          </h3>

          <p className="text-sm leading-relaxed">
            Built for creators who want to share knowledge, ideas and grow their presence online.
          </p>

          <p className="mt-3 text-sm text-gray-500">
            🚀 Made with React + Firebase
          </p>
        </motion.div>

      </div>

      {/* 🔻 BOTTOM BAR */}
      <div className="border-t border-white/10 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MyBlog • All rights reserved
      </div>

    </footer>
  );
}