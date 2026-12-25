import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  // 🔥 SHOW BUTTON AFTER SCROLL
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  // 🔥 SCROLL TO TOP
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>

      {visible && (
        <motion.button
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{
            opacity: 0,
            scale: 0.5,
            y: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.5,
            y: 40,
          }}
          whileHover={{
            scale: 1.1,
            y: -5,
          }}
          whileTap={{
            scale: 0.9,
          }}
          transition={{
            duration: 0.3,
          }}
          className="
          fixed bottom-8 right-8 z-50
          w-14 h-14
          flex items-center justify-center
          rounded-2xl
          bg-[#39FF14]
          text-black
          shadow-[0_0_30px_rgba(57,255,20,0.45)]
          border border-[#39FF14]/40
          backdrop-blur-xl
          overflow-hidden
          group
          "
        >

          {/* 🔥 GLOW */}
          <div className="
          absolute inset-0
          bg-[#39FF14]
          opacity-20
          blur-2xl
          group-hover:opacity-40
          transition-all duration-300
          " />

          {/* 🔥 ICON */}
          <motion.div
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
            className="relative z-10"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 15l7-7 7 7"
              />
            </svg>

          </motion.div>

        </motion.button>
      )}

    </AnimatePresence>
  );
};

export default BackToTop;