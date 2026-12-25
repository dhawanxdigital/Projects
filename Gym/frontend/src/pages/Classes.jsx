import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";





// 🔥 HERO IMAGE
import classesHero from "../assets/classes-hero.jpg";

// 🔥 CLASS IMAGES
import strengthImg from "../assets/strength.jpg";
import cardioImg from "../assets/cardio.jpg";
import yogaImg from "../assets/yoga.jpg";
import crossfitImg from "../assets/crossfit.jpg";
import hiitImg from "../assets/hiit.jpg";
import zumbaImg from "../assets/zumba.jpg";

const categories = [
  "all",
  "strength",
  "cardio",
  "yoga",
  "crossfit",
  "hiit",
  "zumba",
];

const classes = [
  {
    id: 1,
    category: "strength",
    difficulty: "Intermediate",
    title: "Strength Training",
    image: strengthImg,
    description:
      "Build raw power and sculpt your physique with compound lifts and progressive overload techniques.",
    timing: "Mon, Wed, Fri • 6:00 AM & 5:00 PM",
    trainer: "Marcus Rodriguez",
  },

  {
    id: 2,
    category: "cardio",
    difficulty: "Beginner",
    title: "Cardio Blast",
    image: cardioImg,
    description:
      "High-energy cardio sessions designed to boost your heart rate and torch maximum calories.",
    timing: "Tue, Thu, Sat • 7:00 AM & 6:00 PM",
    trainer: "Sarah Chen",
  },

  {
    id: 3,
    category: "yoga",
    difficulty: "All Levels",
    title: "Power Yoga",
    image: yogaImg,
    description:
      "Dynamic yoga flow that builds strength, flexibility, and mental clarity through challenging poses.",
    timing: "Mon, Wed, Fri • 8:00 AM & 7:00 PM",
    trainer: "Priya Patel",
  },

  {
    id: 4,
    category: "crossfit",
    difficulty: "Advanced",
    title: "Crossfit WOD",
    image: crossfitImg,
    description:
      "Daily intense workouts combining functional movements performed at maximum intensity.",
    timing: "Mon-Sat • 5:30 AM, 12:00 PM, 6:30 PM",
    trainer: "Jake Thompson",
  },

  {
    id: 5,
    category: "hiit",
    difficulty: "Intermediate",
    title: "HIIT Inferno",
    image: hiitImg,
    description:
      "30-minute high intensity circuits that maximize afterburn and shred body fat rapidly.",
    timing: "Tue, Thu, Sat • 6:00 AM & 5:30 PM",
    trainer: "Alex Rivera",
  },

  {
    id: 6,
    category: "zumba",
    difficulty: "Beginner",
    title: "Zumba Party",
    image: zumbaImg,
    description:
      "Dance-based fitness class blending Latin rhythms with easy-to-follow choreography for all ages.",
    timing: "Mon, Wed, Fri • 7:00 PM | Sat • 10:00 AM",
    trainer: "Isabella Morales",
  },
];

const difficultyColors = {
  Beginner:
    "bg-[#39FF14]/10 text-[#39FF14] border-[#39FF14]/20",

  Intermediate:
    "bg-orange-500/10 text-orange-400 border-orange-500/20",

  Advanced:
    "bg-red-500/10 text-red-400 border-red-500/20",

  "All Levels":
    "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

const Classes = () => {

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [hoveredId, setHoveredId] =
    useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredClasses =
    activeCategory === "all"
      ? classes
      : classes.filter(
          (cls) =>
            cls.category === activeCategory
        );

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">


     

      <main>

        {/* ================= HERO ================= */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

          {/* HERO IMAGE */}
          <img
            src={classesHero}
            alt="Classes Hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover object-center
            scale-105
            "
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/70" />

          {/* GREEN + ORANGE GLOW */}
          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_left,rgba(57,255,20,0.15),transparent_45%)]
          " />

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_right,rgba(255,98,0,0.12),transparent_45%)]
          " />

          {/* CONTENT */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">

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
                duration: 0.8,
              }}
            >

              {/* BADGE */}
              <div
                className="
                inline-flex
                items-center
                px-5 py-2
                rounded-full
                border border-[#39FF14]/20
                bg-[#39FF14]/10
                text-[#39FF14]
                text-sm
                font-medium
                mb-6
                "
              >
                150+ Classes Weekly
              </div>

              {/* TITLE */}
              <h1
                className="
                text-5xl md:text-7xl lg:text-8xl
                font-black
                uppercase
                tracking-tight
                leading-none
                mb-6
                "
              >

                Forge Your{" "}

                <span className="
                text-[#39FF14]
                drop-shadow-[0_0_30px_rgba(57,255,20,0.8)]
                ">
                  Body
                </span>

              </h1>

              {/* DESC */}
              <p className="
              text-gray-300
              text-lg
              md:text-xl
              max-w-2xl
              mx-auto
              leading-relaxed
              ">
                Six elite training disciplines.
                One destination.
                Find the class that matches your fire.
              </p>

            </motion.div>

          </div>

        </section>

        {/* ================= FILTER BUTTONS ================= */}
        <section className="py-10">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="
            flex items-center justify-center
            gap-3 flex-wrap
            ">

              {categories.map((cat) => (

                <motion.button
                  key={cat}
                  whileTap={{
                    scale: 0.95,
                  }}
                  onClick={() =>
                    setActiveCategory(cat)
                  }
                  className={`
                  px-6 py-3
                  rounded-full
                  uppercase
                  text-sm
                  font-bold
                  tracking-wider
                  transition-all duration-300
                  ${
                    activeCategory === cat
                      ? "bg-[#39FF14] text-black shadow-[0_0_25px_rgba(57,255,20,0.4)]"
                      : "bg-[#1A1A1A] border border-white/10 text-gray-400 hover:text-white"
                  }
                  `}
                >

                  {cat === "all"
                    ? "All Classes"
                    : cat}

                </motion.button>

              ))}

            </div>

          </div>

        </section>

        {/* ================= CLASS CARDS ================= */}
        <section className="pb-28">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <motion.div
              layout
              className="
              grid grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-7
              "
            >

              <AnimatePresence>

                {filteredClasses.map((cls, index) => (

                  <motion.div
                    key={cls.id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 40,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                    transition={{
                      delay: index * 0.05,
                    }}
                    whileHover={{
                      y: -8,
                    }}
                    onMouseEnter={() =>
                      setHoveredId(cls.id)
                    }
                    onMouseLeave={() =>
                      setHoveredId(null)
                    }
                    className="
                    bg-[#111111]
                    border border-white/10
                    rounded-[28px]
                    overflow-hidden
                    group
                    "
                  >

                    {/* IMAGE */}
                    <div className="
                    relative
                    h-[260px]
                    overflow-hidden
                    ">

                      <img
                        src={cls.image}
                        alt={cls.title}
                        className="
                        w-full h-full
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-110
                        "
                      />

                      {/* OVERLAY */}
                      <div className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-black
                      via-black/10
                      to-transparent
                      " />

                      {/* DIFFICULTY */}
                      <div className="
                      absolute top-4 right-4
                      ">

                        <span
                          className={`
                          px-3 py-1
                          rounded-full
                          border
                          text-xs
                          font-bold
                          uppercase
                          tracking-wider
                          backdrop-blur-xl
                          ${
                            difficultyColors[
                              cls.difficulty
                            ]
                          }
                          `}
                        >
                          {cls.difficulty}
                        </span>

                      </div>

                      {/* CATEGORY */}
                      <div className="
                      absolute bottom-4 left-4
                      ">

                        <span className="
                        px-3 py-1
                        rounded-full
                        bg-black/70
                        border border-white/10
                        text-white
                        text-xs
                        uppercase
                        tracking-wider
                        backdrop-blur-xl
                        ">
                          {cls.category}
                        </span>

                      </div>

                    </div>

                    {/* CONTENT */}
                    <div className="p-6">

                      {/* TITLE */}
                      <div className="
                      flex items-start justify-between
                      gap-4 mb-3
                      ">

                        <h3 className="
                        text-3xl
                        font-black
                        uppercase
                        leading-tight
                        ">
                          {cls.title}
                        </h3>

                        <motion.div
                          animate={{
                            rotate:
                              hoveredId === cls.id
                                ? 45
                                : 0,
                          }}
                          className="
                          min-w-[40px]
                          h-[40px]
                          rounded-full
                          bg-[#39FF14]/10
                          border border-[#39FF14]/20
                          flex items-center justify-center
                          "
                        >

                          <i className="
                          ri-arrow-right-up-line
                          text-[#39FF14]
                          text-lg
                          "></i>

                        </motion.div>

                      </div>

                      {/* DESC */}
                      <p className="
                      text-gray-400
                      leading-relaxed
                      text-sm
                      mb-6
                      ">
                        {cls.description}
                      </p>

                      {/* INFO */}
                      <div className="
                      space-y-4
                      pt-5
                      border-t border-white/10
                      ">

                        {/* TIME */}
                        <div className="
                        flex items-center gap-3
                        ">

                          <div className="
                          w-10 h-10
                          rounded-xl
                          bg-[#39FF14]/10
                          flex items-center justify-center
                          ">
                            <i className="
                            ri-time-line
                            text-[#39FF14]
                            "></i>
                          </div>

                          <span className="
                          text-gray-300 text-sm
                          ">
                            {cls.timing}
                          </span>

                        </div>

                        {/* TRAINER */}
                        <div className="
                        flex items-center gap-3
                        ">

                          <div className="
                          w-10 h-10
                          rounded-xl
                          bg-orange-500/10
                          flex items-center justify-center
                          ">
                            <i className="
                            ri-user-star-line
                            text-orange-400
                            "></i>
                          </div>

                          <span className="
                          text-gray-300 text-sm
                          ">
                            Trainer:{" "}

                            <strong className="text-white">
                              {cls.trainer}
                            </strong>

                          </span>

                        </div>

                      </div>

                      {/* BUTTON */}
                      <motion.button
                        whileHover={{
                          scale: 1.02,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className="
                        w-full
                        mt-6
                        py-4
                        rounded-2xl
                        border border-[#39FF14]/30
                        text-[#39FF14]
                        uppercase
                        font-black
                        tracking-widest
                        hover:bg-[#39FF14]/10
                        transition-all duration-300
                        "
                      >
                        Book This Class
                      </motion.button>

                    </div>

                  </motion.div>

                ))}

              </AnimatePresence>

            </motion.div>

          </div>

        </section>

      </main>





    </div>
  );
};

export default Classes;