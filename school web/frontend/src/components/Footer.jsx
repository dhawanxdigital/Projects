import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-10 py-16 grid md:grid-cols-4 gap-10">

        {/* School Info */}
        <div>
          <img
  src={logo}
  alt="Sanskriti Public School Logo"
  className="h-16 mb-4"
/>

          <h3 className="text-xl font-bold text-white">Sanskriti Public School</h3>
          <p className="text-sm mt-2">
            Village Khandra, P.O. Shera<br />
            Panipat, Haryana – 132113
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-[#FACC15] mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-[#FACC15]">Home</Link></li>
            <li><Link to="/facilities" className="hover:text-[#FACC15]">Facilities</Link></li>
            <li><Link to="/gallery" className="hover:text-[#FACC15]">Gallery</Link></li>
            <li><Link to="/disclosure" className="hover:text-[#FACC15]">Mandatory Public Disclosure</Link></li>
            <li><Link to="/contact" className="hover:text-[#FACC15]">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-[#FACC15] mb-4">Contact</h4>
          <p className="text-sm">📞 +91 9050435037</p>
          <p className="text-sm">📞 +91 8396035037</p>
          <p className="text-sm">✉ spskhandra@gmail.com</p>
        </div>

        {/* About */}
        <div>
          <h4 className="text-lg font-semibold text-[#FACC15] mb-4">About School</h4>
          <p className="text-sm leading-relaxed">
            Sanskriti Public School is dedicated to academic excellence,
            discipline and holistic development of students.
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-[#1E3A8A] text-center py-4 text-sm">
        © {new Date().getFullYear()} Sanskriti Public School. All Rights Reserved.
      </div>

    </footer>
  );
}
