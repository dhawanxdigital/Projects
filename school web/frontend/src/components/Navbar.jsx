import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navLink = (path) =>
    location.pathname === path
      ? "text-[#FACC15] border-b-2 border-[#FACC15]"
      : "text-white hover:text-[#FACC15]";

  return (
    <div className="sticky top-0 z-50 bg-white">

      {/* Top Logo Bar */}
      <div className="bg-white py-3 shadow">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img src={logo} className="h-12" alt="logo" />
            <div>
              <h1 className="text-xl font-bold text-[#1E40AF]">
                SANSKRITI PUBLIC SCHOOL
              </h1>
              <p className="text-xs text-gray-600">Khandra, Panipat</p>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-[#1E40AF] text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="bg-[#1E3A8A] hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-center gap-12 py-3 font-semibold tracking-wide">
          <Link to="/" className={navLink("/")}>HOME</Link>
          <Link to="/facilities" className={navLink("/facilities")}>FACILITIES</Link>
          <Link to="/gallery" className={navLink("/gallery")}>GALLERY</Link>
          <Link to="/disclosure" className={navLink("/disclosure")}>MANDATORY PUBLIC DISCLOSURE</Link>
          <Link to="/contact" className={navLink("/contact")}>CONTACT US</Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1E3A8A] text-white px-6 py-4 space-y-4">
          <Link to="/" onClick={()=>setOpen(false)} className="block">Home</Link>
          <Link to="/facilities" onClick={()=>setOpen(false)} className="block">Facilities</Link>
          <Link to="/gallery" onClick={()=>setOpen(false)} className="block">Gallery</Link>
          <Link to="/disclosure" onClick={()=>setOpen(false)} className="block">Mandatory Public Disclosure</Link>
          <Link to="/contact" onClick={()=>setOpen(false)} className="block">Contact Us</Link>
        </div>
      )}

    </div>
  );
}
