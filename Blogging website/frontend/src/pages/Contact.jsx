import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaCommentDots } from "react-icons/fa";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // 🔥 EMAILJS SEND
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.name || !form.email || !form.message) {
      return alert("⚠️ Please fill all fields");
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return alert("⚠️ Enter a valid email");
    }

    try {
      setLoading(true);

      await emailjs.send(
        "service_s5x3tsd",
        "template_jdvquhc",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          time: new Date().toLocaleString(), // ✅ IMPORTANT
        },
        "5HjFbyJVGpW5ILUvi"
      );

      alert("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });

    } catch (err) {
      console.error(err);
      alert("❌ Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "How can I publish a blog?",
      a: "Create an account → Click 'Create Blog' → Publish 🚀"
    },
    {
      q: "Is this platform free?",
      a: "Yes, completely free for all users."
    },
    {
      q: "How do I become admin?",
      a: "Admin role is manually assigned via Firebase."
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 py-16 relative overflow-hidden">

      {/* 🌟 Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-[#10B981]/20 blur-[120px] top-10 left-10 rounded-full" />
      <div className="absolute w-[300px] h-[300px] bg-blue-500/10 blur-[120px] bottom-10 right-10 rounded-full" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-bold leading-tight">
            Contact <span className="text-[#10B981]">Us</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Have questions or feedback? We'd love to hear from you 💬
          </p>

          <div className="mt-8 space-y-4 text-gray-300">
            <p className="flex gap-2 items-center">
              <FaEnvelope className="text-[#10B981]" />
              support@myblog.com
            </p>
            <p className="flex gap-2 items-center">
              <FaMapMarkerAlt className="text-[#10B981]" />
              India
            </p>
          </div>
        </motion.div>

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-3 p-3 rounded-xl bg-white/10 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          />

          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-3 p-3 rounded-xl bg-white/10 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="w-full mb-3 p-3 rounded-xl bg-white/10 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          />

          <button
            disabled={loading}
            className={`w-full py-3 rounded-xl font-medium transition ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-[#10B981] hover:scale-105"
            }`}
          >
            {loading ? "Sending..." : "Send Message 🚀"}
          </button>
        </motion.form>
      </div>

      {/* 🗺 MAP */}
      <div className="mt-16 max-w-6xl mx-auto">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=India&output=embed"
          className="w-full h-[300px] rounded-xl border border-white/10"
        />
      </div>

      {/* ❓ FAQ */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">FAQ</h2>

        {faqs.map((item, i) => (
          <div key={i} className="mb-3">
            <button
              onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              className="w-full text-left p-4 bg-white/5 rounded-xl hover:bg-white/10 transition"
            >
              {item.q}
            </button>

            <AnimatePresence>
              {openFAQ === i && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden bg-white/10 px-4 rounded-b-xl"
                >
                  <p className="py-3 text-gray-300">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* 💬 FLOATING CHAT */}
      <motion.a
        href="https://wa.me/919464797115" // ✅ FIXED
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 bg-[#10B981] p-4 rounded-full shadow-lg hover:shadow-xl transition"
      >
        <FaCommentDots size={20} />
      </motion.a>

    </div>
  );
}