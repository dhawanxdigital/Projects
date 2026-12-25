import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BlogList from "../components/BlogList";
import { db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export default function AllBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const categories = ["Tech", "Life", "Travel"];

  // 🔥 Fetch blogs
  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));

    const unsub = onSnapshot(q, (snap) => {
      setBlogs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return () => unsub();
  }, []);

  // 🔍 Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search.toLowerCase());
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  // 🔍 Filter logic
  const filtered = blogs.filter((b) => {
    const text = `${b.title} ${b.content} ${b.authorName}`.toLowerCase();
    const matchSearch = text.includes(debounced);
    const matchCategory = category ? b.category === category : true;
    return matchSearch && matchCategory;
  });

  return (
    <motion.div
      className="min-h-screen bg-[#020617] text-white px-4 sm:px-6 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >

      <div className="max-w-6xl mx-auto">

        {/* 🔥 HEADER */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-bold">
            Explore Blogs 🚀
          </h1>
          <p className="text-gray-400 mt-2">
            Discover ideas from creators around the world
          </p>
        </motion.div>

        {/* 🔍 SEARCH */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <input
            type="text"
            placeholder="Search blogs..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </motion.div>

        {/* 🏷 FILTER */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setCategory(cat === category ? null : cat)
              }
              className={`px-4 py-1.5 rounded-full text-sm transition
              ${
                cat === category
                  ? "bg-[#22C55E] text-black"
                  : "bg-white/10 text-gray-300 hover:bg-[#22C55E]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ⏳ LOADING */}
        {loading ? (
          <div className="flex flex-col items-center py-20">
            <div className="w-10 h-10 border-4 border-[#22C55E] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 mt-3">Loading blogs...</p>
          </div>
        ) : filtered.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400"
          >
            No blogs found 😕
          </motion.p>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.08 }
              }
            }}
          >
            <BlogList blogs={filtered} />
          </motion.div>
        )}

      </div>
    </motion.div>
  );
}