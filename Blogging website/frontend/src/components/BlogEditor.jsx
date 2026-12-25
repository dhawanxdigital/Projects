import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import { motion } from 'framer-motion';
import 'react-quill/dist/quill.snow.css';

export default function BlogEditor({ onSubmit, initialData }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tech');
  const [image, setImage] = useState('');
  const [imageError, setImageError] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔄 Load edit data
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setContent(initialData.content || '');
      setCategory(initialData.category || 'Tech');
      setImage(initialData.image || '');
    }
  }, [initialData]);

  // 🧠 Clean empty HTML
  const isEmptyContent = (html) => {
    return !html || html === '<p><br></p>';
  };

  // 🚀 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return setError('Title is required');
    if (isEmptyContent(content)) return setError('Content is required');

    try {
      setError('');
      setLoading(true);

      await onSubmit?.({
        title,
        content,
        category,
        image,
      });

    } catch (err) {
      console.error(err);
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // 🔧 Quill Toolbar
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['clean']
    ]
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto p-6 sm:p-8 
      bg-white/5 backdrop-blur-xl border border-white/10 
      rounded-2xl shadow-xl space-y-6 text-white"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >

      {/* ❌ Error */}
      {error && (
        <div className="bg-red-500/20 text-red-400 p-3 rounded-lg text-sm border border-red-500/30">
          {error}
        </div>
      )}

      {/* 📝 Title */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <label className="block text-sm text-gray-400 mb-1">
          Blog Title
        </label>

        <input
          type="text"
          placeholder="Enter an amazing title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl 
          bg-[#020617] border border-white/10 
          focus:ring-2 focus:ring-[#10B981] outline-none 
          text-white placeholder-gray-500"
        />
      </motion.div>

      {/* 🏷 Category */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <label className="block text-sm text-gray-400 mb-1">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-3 rounded-xl 
          bg-[#020617] border border-white/10 
          text-white focus:ring-2 focus:ring-[#10B981] outline-none"
        >
          <option value="Tech">💻 Tech</option>
          <option value="Life">🌱 Life</option>
          <option value="Travel">✈️ Travel</option>
          <option value="Education">📚 Education</option>
        </select>
      </motion.div>

      {/* 🖼 Image */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <label className="block text-sm text-gray-400 mb-1">
          Cover Image URL
        </label>

        <input
          type="url"
          placeholder="https://image-url.com"
          value={image}
          onChange={(e) => {
            setImage(e.target.value);
            setImageError(false);
          }}
          className="w-full px-4 py-3 rounded-xl 
          bg-[#020617] border border-white/10 
          text-white focus:ring-2 focus:ring-[#10B981] outline-none"
        />

        {/* Preview */}
        {image && !imageError && (
          <motion.div
            className="mt-4 rounded-xl border border-white/10 bg-[#020617] flex items-center justify-center overflow-hidden h-48"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <img
              src={image}
              alt="Preview"
              onError={() => setImageError(true)}
              className="max-h-full w-auto object-contain transition duration-300 hover:scale-105"
            />
          </motion.div>
        )}

        {imageError && (
          <p className="text-red-400 text-sm mt-2">
            Invalid image URL
          </p>
        )}
      </motion.div>

      {/* ✍️ Editor */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <label className="block text-sm text-gray-400 mb-2">
          Blog Content
        </label>

        <div className="bg-[#020617] border border-white/10 rounded-xl overflow-hidden">
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            modules={modules}
            className="custom-quill"
          />
        </div>
      </motion.div>

      {/* 🚀 Submit */}
      <motion.button
        type="submit"
        disabled={loading}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        className={`w-full py-3 rounded-xl font-semibold transition ${loading
            ? 'bg-gray-600 cursor-not-allowed'
            : 'bg-[#10B981] hover:bg-[#059669]'
          }`}
      >
        {loading
          ? 'Publishing...'
          : initialData
            ? 'Update Blog ✏️'
            : 'Publish Blog 🚀'}
      </motion.button>

      {/* 🎨 QUILL DARK FIX */}
      <style>
        {`
          .custom-quill .ql-toolbar {
            background: #020617;
            border: none;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }

          .custom-quill .ql-container {
            border: none;
            min-height: 200px;
          }

          .custom-quill .ql-editor {
            color: white;
            font-size: 15px;
          }

          .custom-quill .ql-editor.ql-blank::before {
            color: #6b7280;
          }

          .ql-toolbar button {
            color: white;
          }

          .ql-toolbar .ql-stroke {
            stroke: white;
          }

          .ql-toolbar .ql-fill {
            fill: white;
          }

          .ql-toolbar .ql-picker {
            color: white;
          }

          .ql-picker-options {
            background: #020617 !important;
            color: white !important;
          }
        `}
      </style>

    </motion.form>
  );
}