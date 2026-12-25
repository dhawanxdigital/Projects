import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function BlogList({ blogs = [] }) {

  // 🧠 Clean HTML
  const stripHTML = (html) => html?.replace(/<[^>]+>/g, '') || '';

  // ⏱ Read time estimate
  const getReadTime = (text) => {
    const words = text.split(' ').length;
    return Math.ceil(words / 200); // avg reading speed
  };

  if (!blogs.length) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-400 text-lg">No blogs found 😕</p>
        <p className="text-gray-500 text-sm mt-2">
          Try exploring other categories or come back later
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-10">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {blogs.map((blog, index) => {
          const cleanText = stripHTML(blog.content);
          const readTime = getReadTime(cleanText);

          return (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white/5 backdrop-blur-xl 
              border border-white/10 rounded-2xl overflow-hidden 
              shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >

              {/* 🖼 IMAGE */}
              <div className="relative overflow-hidden h-48">

                <img
                  src={blog.image || '/fallback.jpg'}
                  alt={blog.title}
                  onError={(e) => (e.target.src = '/fallback.jpg')}
                  className="w-full h-full object-cover 
                  group-hover:scale-110 transition duration-500"
                />

                {/* 🌫 Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* 🏷 Category */}
                {blog.category && (
                  <span className="absolute top-3 left-3 
                  bg-[#10B981]/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur shadow">
                    {blog.category}
                  </span>
                )}

                {/* ⏱ Read time */}
                <span className="absolute bottom-3 right-3 text-xs text-gray-200 bg-black/50 px-2 py-1 rounded-full">
                  {readTime} min read
                </span>
              </div>

              {/* 📄 CONTENT */}
              <div className="p-5 flex flex-col flex-grow">

                {/* 📝 TITLE */}
                <h2 className="text-lg font-semibold text-white 
                group-hover:text-[#10B981] transition line-clamp-2">
                  {blog.title}
                </h2>

                {/* 📃 DESCRIPTION */}
                <p className="text-gray-400 text-sm mt-2 line-clamp-3">
                  {cleanText.slice(0, 120) || 'No content available...'}
                </p>

                {/* 📊 META */}
                <div className="mt-4 text-xs text-gray-500 flex justify-between items-center">

                  <div>
                    <p>👤 {blog.authorName || 'Anonymous'}</p>
                    <p>
                      {blog.createdAt?.toDate?.().toLocaleDateString() || ''}
                    </p>
                  </div>

                  {/* 🔗 BUTTON */}
                  <Link
                    to={`/blog/${blog.id}`}
                    className="px-4 py-1.5 rounded-full text-xs font-medium 
                    bg-[#10B981] hover:bg-[#059669] text-white transition shadow"
                  >
                    Read →
                  </Link>

                </div>

              </div>

              {/* ✨ HOVER GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
              transition pointer-events-none 
              bg-gradient-to-br from-[#10B981]/10 via-transparent to-transparent" />

            </motion.div>
          );
        })}

      </div>
    </div>
  );
}