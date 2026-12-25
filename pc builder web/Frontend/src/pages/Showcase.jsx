import { useState, useMemo, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  Eye,
  Heart,
  X,
  Sparkles,
} from "lucide-react";

// IMAGES

import build6 from "../assets/build6.jpg";
import build7 from "../assets/build7.jpg";
import build8 from "../assets/build8.jpg";
import build9 from "../assets/build9.jpg";
import build10 from "../assets/build10.jpg";
import build11 from "../assets/build11.jpg";
import build12 from "../assets/build12.jpg";
import build13 from "../assets/build13.jpg";
import build14 from "../assets/build14.jpg";
import build15 from "../assets/build15.jpg";
import build16 from "../assets/build16.jpg";
import build17 from "../assets/build17.jpg";

const setupCategories = [
  "All",
  "RGB Gaming",
  "Multi-Monitor",
  "Streaming",
  "Minimal",
  "High-End Workstation",
];

const setups = [
  {
    id: 1,
    name: "Neon Thunder",
    category: "RGB Gaming",
    image: build6,
    likes: 2800,
    views: 45200,
    description:
      "Full RGB immersion with synchronized lighting across all peripherals, custom water cooling and premium battlestation aesthetics.",
    specs: [
      "RTX 4090",
      "Ryzen 9",
      "32GB DDR5",
      "4K Display",
    ],
    tags: [
      "RGB",
      "Gaming",
      "Performance",
    ],
  },

  {
    id: 2,
    name: "Plasma Chamber",
    category: "RGB Gaming",
    image: build7,
    likes: 1900,
    views: 38100,
    description:
      "Cyberpunk inspired gaming desk setup with purple ambient lighting and premium gaming peripherals.",
    specs: [
      "RTX 4080",
      "Intel i9",
      "NZXT Build",
      "RGB Fans",
    ],
    tags: [
      "Cyberpunk",
      "Gaming",
      "RGB",
    ],
  },

  {
    id: 3,
    name: "Triple Vision",
    category: "Multi-Monitor",
    image: build8,
    likes: 1700,
    views: 32400,
    description:
      "Immersive triple monitor workstation designed for productivity and competitive gaming.",
    specs: [
      "Triple Monitors",
      "RTX 4080",
      "Streaming",
      "144Hz",
    ],
    tags: [
      "Productivity",
      "Triple Setup",
      "Gaming",
    ],
  },

  {
    id: 4,
    name: "Flight Deck Pro",
    category: "Multi-Monitor",
    image: build9,
    likes: 2200,
    views: 40900,
    description:
      "Curved monitor gaming setup optimized for sim racing and immersive gameplay.",
    specs: [
      "Ultrawide",
      "Curved",
      "RTX 4070",
      "RGB",
    ],
    tags: [
      "Racing",
      "Simulator",
      "Gaming",
    ],
  },

  {
    id: 5,
    name: "Stream Nexus",
    category: "Streaming",
    image: build10,
    likes: 3400,
    views: 68700,
    description:
      "Professional streaming desk setup with dual PC workflow and advanced lighting.",
    specs: [
      "Dual PC",
      "Streaming",
      "RGB",
      "Studio Lights",
    ],
    tags: [
      "Streaming",
      "Creator",
      "Gaming",
    ],
  },

  {
    id: 6,
    name: "Zen Workspace",
    category: "Minimal",
    image: build11,
    likes: 4500,
    views: 89200,
    description:
      "Minimal white desk setup with soft lighting and distraction free workspace design.",
    specs: [
      "Minimal",
      "White Theme",
      "Clean Desk",
      "Mac Style",
    ],
    tags: [
      "Minimal",
      "Workspace",
      "Clean",
    ],
  },

  {
    id: 7,
    name: "Render Beast",
    category: "High-End Workstation",
    image: build12,
    likes: 1200,
    views: 28300,
    description:
      "Heavy multitasking workstation made for editing, rendering and 3D workflows.",
    specs: [
      "Threadripper",
      "RTX 4090",
      "64GB RAM",
      "4TB SSD",
    ],
    tags: [
      "Editing",
      "Render",
      "Workstation",
    ],
  },

  {
    id: 8,
    name: "E-Sports Arena",
    category: "Streaming",
    image: build13,
    likes: 2800,
    views: 52300,
    description:
      "Competitive gaming setup with ultra-fast peripherals and esports focused layout.",
    specs: [
      "360Hz",
      "RTX 4080",
      "Esports",
      "Mechanical",
    ],
    tags: [
      "Competitive",
      "FPS",
      "Gaming",
    ],
  },

  {
    id: 9,
    name: "Nordic Clean",
    category: "Minimal",
    image: build14,
    likes: 3200,
    views: 60200,
    description:
      "Clean Scandinavian style setup with minimal cable visibility and elegant lighting.",
    specs: [
      "Minimal",
      "Wireless",
      "White Build",
      "Clean",
    ],
    tags: [
      "Minimal",
      "Desk",
      "Clean",
    ],
  },

  {
    id: 10,
    name: "Dev Fortress",
    category: "High-End Workstation",
    image: build15,
    likes: 987,
    views: 21400,
    description:
      "Developer workstation featuring multiple displays and advanced coding workflow.",
    specs: [
      "Multi Display",
      "RTX 4080",
      "Mechanical",
      "Productivity",
    ],
    tags: [
      "Developer",
      "Coding",
      "Workstation",
    ],
  },

  {
    id: 11,
    name: "Crimson Aurora",
    category: "RGB Gaming",
    image: build16,
    likes: 3400,
    views: 56100,
    description:
      "Aggressive red RGB setup built for high performance gaming and aesthetics.",
    specs: [
      "RTX 4090",
      "Red RGB",
      "Ryzen 9",
      "Gaming",
    ],
    tags: [
      "RGB",
      "Gaming",
      "Performance",
    ],
  },

  {
    id: 12,
    name: "Content Creator HQ",
    category: "Streaming",
    image: build17,
    likes: 1900,
    views: 36100,
    description:
      "Creator focused battlestation optimized for streaming, editing and productivity.",
    specs: [
      "Streaming",
      "Creator Gear",
      "Studio",
      "RTX 4080",
    ],
    tags: [
      "Creator",
      "Streaming",
      "Editing",
    ],
  },
];

function formatNumber(number) {
  if (number >= 1000) {
    return `${(number / 1000).toFixed(1)}k`;
  }

  return number.toString();
}

function Showcase() {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selectedSetup, setSelectedSetup] =
    useState(null);

  useEffect(() => {

    if (selectedSetup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };

  }, [selectedSetup]);

  const filteredSetups = useMemo(() => {

    if (activeCategory === "All") {
      return setups;
    }

    return setups.filter(
      (setup) =>
        setup.category === activeCategory
    );

  }, [activeCategory]);

  return (

    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-600/10 blur-[140px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="text-center mb-16"
        >

          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-cyan-500/20"
          >

            <Sparkles className="w-10 h-10 text-white" />

          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">

            Gaming Setup{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Showcase
            </span>

          </h1>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-8">

            Browse our community's most inspiring battlestations.
            From RGB beasts to minimalist havens —
            find the setup that sparks your next build.

          </p>

        </motion.div>

        {/* FILTERS */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >

          {setupCategories.map((category) => (

            <motion.button
              key={category}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20"
                  : "bg-[#111827] border border-purple-500/20 text-gray-400 hover:text-white hover:border-cyan-400/40"
              }`}
            >

              {category}

            </motion.button>

          ))}

        </motion.div>

        {/* GRID */}

        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >

          <AnimatePresence mode="popLayout">

            {filteredSetups.map(
              (setup, index) => (

                <motion.div
                  layout
                  key={setup.id}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  onClick={() =>
                    setSelectedSetup(setup)
                  }
                  className="group bg-[#0B1020] border border-cyan-500/20 rounded-2xl overflow-hidden cursor-pointer hover:border-cyan-400/40 transition-all duration-500"
                >

                  {/* IMAGE */}

                  <div className="relative overflow-hidden h-[320px]">

                    <img
                      src={setup.image}
                      alt={setup.name}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    {/* OVERLAY */}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent opacity-100 z-10" />

                    {/* CATEGORY */}

                    <div className="absolute top-4 left-4 z-20 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">

                      {setup.category}

                    </div>

                    {/* STATS */}

                    <div className="absolute top-4 right-4 z-20 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition duration-500">

                      <div className="flex items-center gap-1 text-white text-xs">

                        <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />

                        {formatNumber(setup.likes)}

                      </div>

                      <div className="flex items-center gap-1 text-white text-xs">

                        <Eye className="w-3.5 h-3.5" />

                        {formatNumber(setup.views)}

                      </div>

                    </div>

                    {/* HOVER CONTENT */}

                    <div className="absolute inset-0 flex items-end z-20 pointer-events-none">

                      <div className="w-full p-5 md:p-6 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">

                        <h3 className="text-3xl font-black mb-3 text-white">

                          {setup.name}

                        </h3>

                        <p className="text-gray-200 text-sm leading-7 mb-4 max-w-[95%]">

                          {setup.description}

                        </p>

                        {/* SPECS */}

                        <div className="flex flex-wrap gap-2 mb-4">

                          {setup.specs.map((spec) => (

                            <span
                              key={spec}
                              className="bg-purple-500/10 border border-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-[11px]"
                            >

                              {spec}

                            </span>

                          ))}

                        </div>

                        {/* TAGS */}

                        <div className="flex flex-wrap gap-2">

                          {setup.tags.map((tag) => (

                            <span
                              key={tag}
                              className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-[11px]"
                            >

                              #{tag}

                            </span>

                          ))}

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* FOOTER */}

                  <div className="p-5 bg-[#101427]">

                    <h2 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition">

                      {setup.name}

                    </h2>

                    <div className="flex items-center justify-between">

                      <p className="text-sm text-gray-500">

                        {setup.category}

                      </p>

                      <div className="flex items-center gap-4">

                        <div className="flex items-center gap-1 text-xs text-gray-500">

                          <Heart className="w-3 h-3" />

                          {formatNumber(setup.likes)}

                        </div>

                        <div className="flex items-center gap-1 text-xs text-gray-500">

                          <Eye className="w-3 h-3" />

                          {formatNumber(setup.views)}

                        </div>

                      </div>

                    </div>

                  </div>

                </motion.div>

              )
            )}

          </AnimatePresence>

        </motion.div>

      </div>

      {/* MODAL */}

      <AnimatePresence>

        {selectedSetup && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() =>
              setSelectedSetup(null)
            }
            className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >

            <motion.div
              initial={{
                scale: 0.9,
                opacity: 0,
                y: 40,
              }}
              animate={{
                scale: 1,
                opacity: 1,
                y: 0,
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                damping: 22,
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
              className="relative w-full max-w-4xl rounded-[26px] overflow-hidden bg-[#0B1020] border border-cyan-500/20"
            >

              {/* CLOSE */}

              <button
                onClick={() =>
                  setSelectedSetup(null)
                }
                className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center hover:rotate-90 transition-all duration-300"
              >

                <X className="w-5 h-5 text-white" />

              </button>

              {/* IMAGE */}

              <div className="relative h-[220px] md:h-[320px] overflow-hidden">

                <img
                  src={selectedSetup.image}
                  alt={selectedSetup.name}
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#090B18] via-[#090B18]/20 to-transparent" />

                <div className="absolute bottom-5 left-5 z-20">

                  <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-4 py-1.5 rounded-full text-xs font-medium backdrop-blur-md shadow-lg shadow-cyan-500/10">

                    {selectedSetup.category}

                  </span>

                </div>

              </div>

              {/* CONTENT */}

              <div className="p-6 md:p-8 bg-gradient-to-br from-[#0B1020] to-[#0D1228]">

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">

                  <div className="max-w-3xl">

                    <h2 className="text-3xl md:text-5xl font-black mb-5 leading-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">

                      {selectedSetup.name}

                    </h2>

                    <p className="text-gray-300 leading-8 text-[15px] md:text-base">

                      {selectedSetup.description}

                    </p>

                  </div>

                  <div className="flex items-center gap-6 shrink-0">

                    <div className="flex items-center gap-2 text-gray-400">

                      <Heart className="w-5 h-5 fill-red-500 text-red-500" />

                      <span className="text-sm font-medium">

                        {selectedSetup.likes.toLocaleString()}

                      </span>

                    </div>

                    <div className="flex items-center gap-2 text-gray-400">

                      <Eye className="w-5 h-5" />

                      <span className="text-sm font-medium">

                        {selectedSetup.views.toLocaleString()}

                      </span>

                    </div>

                  </div>

                </div>

                {/* SPECS */}

                <div className="mb-8">

                  <h3 className="text-cyan-400 uppercase tracking-[4px] text-sm font-bold mb-4">

                    Hardware Specs

                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {selectedSetup.specs.map((spec) => (

                      <motion.span
                        key={spec}
                        whileHover={{
                          y: -3,
                          scale: 1.05,
                        }}
                        className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium backdrop-blur-md hover:border-purple-400/40 transition-all duration-300"
                      >

                        {spec}

                      </motion.span>

                    ))}

                  </div>

                </div>

                {/* TAGS */}

                <div>

                  <h3 className="text-cyan-400 uppercase tracking-[4px] text-sm font-bold mb-4">

                    Tags

                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {selectedSetup.tags.map((tag) => (

                      <motion.span
                        key={tag}
                        whileHover={{
                          y: -3,
                          scale: 1.05,
                        }}
                        className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm backdrop-blur-md hover:border-cyan-400/40 transition-all duration-300"
                      >

                        #{tag}

                      </motion.span>

                    ))}

                  </div>

                </div>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  );
}

export default Showcase;