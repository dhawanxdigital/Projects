import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Classes", path: "/classes" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ],

  products: [
    { name: "Supplements", path: "/products" },
    { name: "Equipment", path: "/products" },
    { name: "Apparel", path: "/products" },
    { name: "Accessories", path: "/products" },
  ],

  support: [
    { name: "FAQ", path: "/#faq" },
    { name: "Privacy Policy", path: "/#" },
    { name: "Terms of Service", path: "/#" },
    { name: "Cookie Policy", path: "/#" },
  ],
};

const socialLinks = [
  {
    icon: "ri-instagram-line",
    url: "#",
  },
  {
    icon: "ri-facebook-fill",
    url: "#",
  },
  {
    icon: "ri-youtube-fill",
    url: "#",
  },
  {
    icon: "ri-tiktok-fill",
    url: "#",
  },
  {
    icon: "ri-twitter-x-fill",
    url: "#",
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#0B0F0C] border-t border-[#39FF14]/10 overflow-hidden">

      {/* 🔥 TOP GLOW */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-[#39FF14]/30 shadow-[0_0_20px_#39FF14]" />

      {/* 🔥 BACKGROUND EFFECT */}
      <div className="absolute inset-0 opacity-20">

        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#39FF14] blur-[120px]" />

        <div className="absolute bottom-[-120px] right-[-100px] w-[300px] h-[300px] bg-[#00ff88] blur-[120px]" />

      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 py-20">

          {/* ================= BRAND ================= */}
          <div className="lg:col-span-2">

            {/* LOGO */}
            <Link
              to="/"
              className="flex items-center gap-3 group mb-6"
            >

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.08,
                }}
                className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#39FF14] to-[#00ff88] shadow-[0_0_25px_rgba(57,255,20,0.5)]"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
                </svg>

                {/* GLOW */}
                <div className="absolute inset-0 bg-[#39FF14] blur-xl opacity-30 rounded-xl -z-10" />

              </motion.div>

              <span className="text-2xl font-black text-white uppercase tracking-wider">
                Iron
                <span className="text-[#39FF14]">
                  Forge
                </span>
              </span>

            </Link>

            {/* DESC */}
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-8">
              Forge your legacy at the world's most elite fitness destination.
              Premium equipment, world-class trainers, and a powerful community
              that pushes you beyond your limits.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-4">

              {socialLinks.map((social) => (
                <motion.a
                  key={social.icon}
                  href={social.url}
                  whileHover={{
                    y: -5,
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                  relative
                  w-11 h-11
                  flex items-center justify-center
                  rounded-xl
                  bg-white/5
                  border border-white/10
                  text-gray-400
                  hover:text-[#39FF14]
                  hover:border-[#39FF14]/30
                  backdrop-blur-xl
                  transition-all duration-300
                  overflow-hidden
                  group
                  "
                >

                  {/* HOVER GLOW */}
                  <div className="
                  absolute inset-0
                  bg-[#39FF14]/10
                  opacity-0
                  group-hover:opacity-100
                  transition-all duration-300
                  " />

                  <i
                    className={`${social.icon} text-lg relative z-10`}
                  ></i>

                </motion.a>
              ))}

            </div>

          </div>

          {/* ================= COMPANY ================= */}
          <div>

            <h4 className="text-white font-bold uppercase tracking-widest mb-5 text-sm">
              Company
            </h4>

            <ul className="space-y-3">

              {footerLinks.company.map((link) => (
                <li key={link.name}>

                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#39FF14] text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* ================= PRODUCTS ================= */}
          <div>

            <h4 className="text-white font-bold uppercase tracking-widest mb-5 text-sm">
              Shop
            </h4>

            <ul className="space-y-3">

              {footerLinks.products.map((link) => (
                <li key={link.name}>

                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#39FF14] text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* ================= SUPPORT ================= */}
          <div>

            <h4 className="text-white font-bold uppercase tracking-widest mb-5 text-sm">
              Support
            </h4>

            <ul className="space-y-3">

              {footerLinks.support.map((link) => (
                <li key={link.name}>

                  <a
                    href={link.path}
                    className="text-gray-400 hover:text-[#39FF14] text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </a>

                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* COPYRIGHT */}
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} IronForge Fitness.
            All rights reserved.
          </p>

          {/* PAYMENT */}
          <div className="flex items-center gap-3 text-gray-400 text-sm">

            <motion.i
              whileHover={{
                scale: 1.15,
                color: "#39FF14",
              }}
              className="ri-visa-line text-xl cursor-pointer"
            />

            <motion.i
              whileHover={{
                scale: 1.15,
                color: "#39FF14",
              }}
              className="ri-mastercard-line text-xl cursor-pointer"
            />

            <motion.i
              whileHover={{
                scale: 1.15,
                color: "#39FF14",
              }}
              className="ri-paypal-line text-xl cursor-pointer"
            />

            <span className="ml-2 text-gray-500">
              Secure payments
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;