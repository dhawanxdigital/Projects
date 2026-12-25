import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-[#0B0F0C] flex items-center justify-center overflow-hidden z-[999]">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute w-[300px] h-[300px] bg-[#39FF14]/20 blur-[120px] rounded-full" />

      {/* 🔥 OUTER RING */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "linear",
        }}
        className="
        absolute
        w-40 h-40
        rounded-full
        border border-[#39FF14]/20
        "
      />

      {/* 🔥 MIDDLE RING */}
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "linear",
        }}
        className="
        absolute
        w-28 h-28
        rounded-full
        border-2 border-t-[#39FF14]
        border-r-transparent
        border-b-[#39FF14]/20
        border-l-transparent
        shadow-[0_0_25px_rgba(57,255,20,0.4)]
        "
      />

      {/* 🔥 CENTER LOGO */}
      <motion.div
        initial={{
          scale: 0.8,
          opacity: 0,
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: 1,
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="relative flex flex-col items-center justify-center"
      >

        {/* LOGO BOX */}
        <div
          className="
          relative
          w-20 h-20
          rounded-2xl
          bg-gradient-to-br from-[#39FF14] to-[#00ff88]
          flex items-center justify-center
          shadow-[0_0_40px_rgba(57,255,20,0.5)]
          "
        >

          {/* ICON */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-9 h-9 text-black"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>

          {/* INNER GLOW */}
          <div className="absolute inset-0 rounded-2xl bg-[#39FF14] blur-xl opacity-30" />

        </div>

        {/* BRAND */}
        <motion.h1
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="
          mt-6
          text-3xl
          font-black
          uppercase
          tracking-[0.25em]
          text-white
          "
        >
          Iron
          <span className="text-[#39FF14]">
            Forge
          </span>
        </motion.h1>

        {/* LOADING TEXT */}
        <motion.p
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
          }}
          className="mt-2 text-sm tracking-[0.3em] uppercase text-gray-500"
        >
          Loading
        </motion.p>

      </motion.div>

    </div>
  );
};

export default Loader;