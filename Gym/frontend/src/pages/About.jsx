import { useEffect } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import ScrollProgress from "../components/ScrollProgress";
import BackToTop from "../components/BackToTop";

// ================= IMAGES =================
import aboutHero from "../assets/about-hero.jpg";
import founderImg from "../assets/founder.jpg";

const achievements = [
  {
    value: 12,
    suffix: "",
    label: "Years Of Excellence",
  },

  {
    value: 5000,
    suffix: "+",
    label: "Lives Transformed",
  },

  {
    value: 50,
    suffix: "+",
    label: "Elite Trainers",
  },

  {
    value: 98,
    suffix: "%",
    label: "Member Satisfaction",
  },
];

const values = [
  {
    icon: "ri-fire-fill",
    title: "Relentless Excellence",
    description:
      "We push beyond limits every single day and demand greatness in every rep, workout, and transformation.",
  },

  {
    icon: "ri-team-fill",
    title: "Community First",
    description:
      "IronForge is more than a gym. It is a powerful community focused on support and growth together.",
  },

  {
    icon: "ri-flask-fill",
    title: "Science Driven",
    description:
      "Every training system and recovery protocol is backed by modern sports science and proven methods.",
  },

  {
    icon: "ri-shield-star-fill",
    title: "Integrity Always",
    description:
      "No gimmicks. No shortcuts. Only real discipline, real coaching, and real transformation.",
  },
];

const reasons = [
  {
    icon: "ri-building-4-line",
    title: "World Class Facility",
    description:
      "30,000 sq ft elite training facility with cutting-edge equipment and luxury amenities.",
  },

  {
    icon: "ri-user-star-line",
    title: "Elite Coaching",
    description:
      "Certified professional trainers with years of real-world transformation experience.",
  },

  {
    icon: "ri-smartphone-line",
    title: "Smart Training Tech",
    description:
      "Track workouts, progress, nutrition, and classes through our powerful mobile app.",
  },

  {
    icon: "ri-24-hours-line",
    title: "24/7 Access",
    description:
      "Train anytime with secure round-the-clock access and premium member support.",
  },

  {
    icon: "ri-heart-pulse-line",
    title: "Recovery & Wellness",
    description:
      "Sauna, recovery lounge, nutrition guidance, and wellness systems built for results.",
  },

  {
    icon: "ri-award-line",
    title: "Proven Results",
    description:
      "Thousands of successful body transformations and a 98% satisfaction rate.",
  },
];

const timeline = [
  {
    year: "2014",
    title: "The Foundation",
    description:
      "IronForge opened with one mission — create the ultimate fitness transformation experience.",
  },

  {
    year: "2016",
    title: "Rapid Expansion",
    description:
      "Expanded the facility and introduced dedicated CrossFit and yoga training zones.",
  },

  {
    year: "2018",
    title: "Elite Certification",
    description:
      "Built a team of NASM-certified trainers and launched nutrition coaching systems.",
  },

  {
    year: "2020",
    title: "Digital Evolution",
    description:
      "Launched our online training platform and virtual coaching experience.",
  },

  {
    year: "2023",
    title: "The New Standard",
    description:
      "Completed a premium facility upgrade with advanced training technology.",
  },

  {
    year: "2026",
    title: "Global Expansion",
    description:
      "Opening multiple new locations and launching IronForge performance gear worldwide.",
  },
];

export default function About() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-black text-white overflow-hidden">

      <ScrollProgress />

      <main>

        {/* ================================================= */}
        {/* HERO */}
        {/* ================================================= */}

        <section className="
        relative
        pt-32 pb-24
        md:pt-40 md:pb-32
        overflow-hidden
        ">

          {/* BG IMAGE */}

          <img
            src={aboutHero}
            alt="About Hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover object-center
            scale-105
            "
          />

          {/* OVERLAYS */}

          <div className="absolute inset-0 bg-black/80" />

          <div className="
          absolute inset-0
          bg-gradient-to-b
          from-black/40
          via-black/70
          to-black
          " />

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.15),transparent_65%)]
          " />

          {/* CONTENT */}

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          text-center
          ">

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

              <span className="
              inline-flex
              items-center
              px-5 py-2
              rounded-full
              bg-[#39FF14]/10
              border border-[#39FF14]/20
              text-[#39FF14]
              text-sm
              font-semibold
              mb-7
              ">

                Our Story

              </span>

              <h1 className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-black
              uppercase
              tracking-tight
              leading-[1]
              mb-6
              ">

                Forged In{" "}

                <span className="
                text-[#39FF14]
                drop-shadow-[0_0_30px_rgba(57,255,20,0.8)]
                ">
                  Fire
                </span>

              </h1>

              <p className="
              text-gray-300
              text-base md:text-lg
              leading-relaxed
              max-w-3xl
              mx-auto
              ">

                What started as a vision in 2014 has grown into
                one of the most elite fitness destinations in the country.

              </p>

            </motion.div>

          </div>

        </section>

        {/* ================================================= */}
        {/* STORY */}
        {/* ================================================= */}

        <section className="py-24">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            grid lg:grid-cols-2
            gap-16
            items-center
            ">

              {/* LEFT */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: -50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
              >

                <h2 className="
                text-3xl md:text-5xl
                font-black
                uppercase
                leading-tight
                mb-6
                ">

                  The IronForge{" "}

                  <span className="text-[#39FF14]">
                    Legacy
                  </span>

                </h2>

                <p className="
                text-gray-400
                leading-relaxed
                mb-5
                ">

                  IronForge was created with one uncompromising belief:
                  fitness should transform every aspect of your life.

                </p>

                <p className="
                text-gray-400
                leading-relaxed
                mb-5
                ">

                  Every training zone, every machine, and every coach
                  was selected to inspire greatness and push limits.

                </p>

                <p className="
                text-gray-400
                leading-relaxed
                ">

                  Today IronForge stands as a symbol of discipline,
                  strength, transformation, and elite performance.

                </p>

              </motion.div>

              {/* RIGHT */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
              >

                <div className="relative">

                  <div className="
                  absolute inset-0
                  bg-[#39FF14]/10
                  blur-3xl
                  rounded-full
                  scale-75
                  " />

                  <img
                    src={founderImg}
                    alt="Founder"
                    className="
                    relative
                    w-full
                    rounded-3xl
                    border border-white/10
                    "
                  />

                </div>

              </motion.div>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* STATS */}
        {/* ================================================= */}

        <section className="
        py-20
        bg-[#0d0d0d]
        border-y border-white/5
        ">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            grid grid-cols-2 md:grid-cols-4
            gap-8
            ">

              {achievements.map((item, index) => (

                <motion.div
                  key={item.label}
                  className="text-center"
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >

                  <div className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-8
                  ">

                    <h2 className="
                    text-4xl md:text-6xl
                    font-black
                    text-[#39FF14]
                    mb-3
                    ">

                      <CountUp
                        end={item.value}
                        duration={3}
                        enableScrollSpy
                        scrollSpyOnce
                      />

                      {item.suffix}

                    </h2>

                    <div className="
                    h-[2px]
                    w-14
                    bg-[#39FF14]
                    mx-auto
                    mb-3
                    rounded-full
                    " />

                    <p className="
                    text-gray-400
                    text-sm
                    uppercase
                    tracking-wider
                    ">

                      {item.label}

                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* VALUES */}
        {/* ================================================= */}

        <section className="
        py-24
        bg-black
        ">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-5xl
              font-black
              uppercase
              mb-4
              ">

                What We{" "}

                <span className="text-[#39FF14]">
                  Stand For
                </span>

              </h2>

            </div>

            <div className="
            grid md:grid-cols-2
            gap-6
            ">

              {values.map((item, index) => (

                <motion.div
                  key={item.title}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-7
                  "
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >

                  <div className="flex gap-5">

                    <div className="
                    w-14 h-14
                    rounded-xl
                    flex items-center justify-center
                    bg-[#39FF14]/10
                    border border-[#39FF14]/20
                    flex-shrink-0
                    ">

                      <i className={`
                      ${item.icon}
                      text-[#39FF14]
                      text-2xl
                      `} />

                    </div>

                    <div>

                      <h4 className="
                      text-xl
                      font-black
                      uppercase
                      mb-3
                      ">

                        {item.title}

                      </h4>

                      <p className="
                      text-gray-400
                      leading-relaxed
                      ">

                        {item.description}

                      </p>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* WHY US */}
        {/* ================================================= */}

        <section className="
        py-24
        bg-[#0d0d0d]
        ">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-5xl
              font-black
              uppercase
              mb-4
              ">

                Why{" "}

                <span className="text-[#39FF14]">
                  IronForge
                </span>

              </h2>

            </div>

            <div className="
            grid md:grid-cols-2 lg:grid-cols-3
            gap-6
            ">

              {reasons.map((item, index) => (

                <motion.div
                  key={item.title}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-8
                  text-center
                  "
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                >

                  <div className="
                  w-16 h-16
                  rounded-2xl
                  flex items-center justify-center
                  bg-[#39FF14]/10
                  border border-[#39FF14]/20
                  mx-auto
                  mb-5
                  ">

                    <i className={`
                    ${item.icon}
                    text-[#39FF14]
                    text-3xl
                    `} />

                  </div>

                  <h4 className="
                  text-xl
                  font-black
                  uppercase
                  mb-4
                  ">

                    {item.title}

                  </h4>

                  <p className="
                  text-gray-400
                  leading-relaxed
                  ">

                    {item.description}

                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* TIMELINE */}
        {/* ================================================= */}

        <section className="
        py-24
        bg-black
        ">

          <div className="
          max-w-5xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-5xl
              font-black
              uppercase
              mb-4
              ">

                Our{" "}

                <span className="text-[#39FF14]">
                  Journey
                </span>

              </h2>

            </div>

            <div className="relative">

              <div className="
              absolute
              left-4 md:left-1/2
              top-0 bottom-0
              w-[2px]
              bg-[#39FF14]
              " />

              {timeline.map((item, index) => (

                <motion.div
                  key={item.year}
                  className={`
                  relative
                  flex
                  mb-12
                  ${index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"}
                  `}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                >

                  <div className="
                  absolute
                  left-4 md:left-1/2
                  w-4 h-4
                  rounded-full
                  bg-[#39FF14]
                  -translate-x-1.5
                  top-6
                  shadow-[0_0_20px_rgba(57,255,20,0.8)]
                  " />

                  <div className={`
                  ml-14 md:ml-0
                  md:w-[45%]
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-6
                  ${index % 2 === 0
                    ? "md:mr-auto"
                    : "md:ml-auto"}
                  `}>

                    <span className="
                    text-[#39FF14]
                    font-bold
                    tracking-widest
                    text-sm
                    ">

                      {item.year}

                    </span>

                    <h4 className="
                    text-2xl
                    font-black
                    uppercase
                    mt-2 mb-4
                    ">

                      {item.title}

                    </h4>

                    <p className="
                    text-gray-400
                    leading-relaxed
                    ">

                      {item.description}

                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

      </main>

      <BackToTop />

    </div>
  );
}