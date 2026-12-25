import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-[#1E293B]">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-4 gap-12 text-gray-400"
      >

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-[#38BDF8] mb-4">
            Ayuka<span className="text-white">Developers</span>
          </h2>
          <p className="text-sm leading-relaxed">
            We build high-quality websites, software and mobile applications
            that help businesses grow in the digital world.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-[#38BDF8]">About</Link></li>
            <li><Link to="/services" className="hover:text-[#38BDF8]">Services</Link></li>
            <li><a href="/services" className="hover:text-[#38BDF8]">Careers</a></li>
            <li><Link to="/contact" className="hover:text-[#38BDF8]">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>Website Development</li>
            <li>Mobile App Development</li>
            <li>UI/UX Design</li>
            <li>Custom Software</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p className="text-sm">📧 hr@ayukadevelopers.com</p>
          <p className="text-sm mt-2">📞 +91 9050435037</p>
        </div>

      </motion.div>

      {/* Bottom */}
      <div className="border-t border-[#1E293B] py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Ayuka Developers. All rights reserved.
      </div>

    </footer>
  );
}
