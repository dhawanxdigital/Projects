import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-[#38BDF8] border-b-2 border-[#38BDF8]"
      : "text-gray-300 hover:text-[#38BDF8]";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-lg border-b border-[#1E293B]"
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-[#38BDF8]">
          Ayuka<span className="text-white">Developers</span>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 font-medium">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>

        {/* CTA */}
        <NavLink
          to="/contact"
          className="hidden md:inline-block bg-[#38BDF8] text-[#020617] px-6 py-2 rounded-full font-semibold hover:scale-110 transition"
        >
          Get In Touch
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden bg-[#020617] px-8 py-6 space-y-5 text-center"
        >
          <NavLink onClick={() => setOpen(false)} to="/" className="block text-white">Home</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/about" className="block text-white">About</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/services" className="block text-white">Services</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact" className="block text-white">Contact</NavLink>
        </motion.div>
      )}
    </motion.nav>
  );
}
