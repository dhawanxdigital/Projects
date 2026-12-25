import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import CountUp from "react-countup";

import ScrollProgress from "../components/ScrollProgress";
import BackToTop from "../components/BackToTop";

// ================= IMAGES =================
import heroImg from "../assets/hero.jpg";

import program1 from "../assets/program1.jpg";
import program2 from "../assets/program2.jpg";
import program3 from "../assets/program3.jpg";

import product1 from "../assets/product2.jpg";
import product2 from "../assets/product1.jpg";

import gym1 from "../assets/gym1.jpg";
import gym2 from "../assets/gym2.jpg";
import gym3 from "../assets/gym3.jpg";

import appImg from "../assets/app.jpg";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  visible: (i = 1) => ({
    opacity: 1,
    y: 0,

    transition: {
      delay: i * 0.12,
      duration: 0.8,
    },
  }),
};

const stats = [
  {
    number: 5000,
    suffix: "+",
    text: "Active Members",
  },

  {
    number: 150,
    suffix: "+",
    text: "Classes Weekly",
  },

  {
    number: 50,
    suffix: "+",
    text: "Elite Trainers",
  },

  {
    number: 12,
    suffix: "",
    text: "Years Experience",
  },
];

const programs = [
  {
    image: program1,
    title: "Strength Training",
    desc: "Elite strength programs crafted for explosive muscle growth and power.",
  },

  {
    image: program2,
    title: "Cardio Blast",
    desc: "High-intensity cardio sessions to burn fat and improve endurance.",
  },

  {
    image: program3,
    title: "Power Yoga",
    desc: "Enhance flexibility, recovery, and focus through power yoga flows.",
  },
];

const products = [
  {
    image: product1,
    title: "Whey Protein",
    category: "Supplements",
    price: "$49",
    oldPrice: "$69",
    desc: "Premium whey isolate designed for recovery and lean muscle growth.",
  },

  {
    image: product2,
    title: "Elite Dumbbells",
    category: "Equipment",
    price: "$129",
    oldPrice: "$179",
    desc: "Heavy-duty dumbbells engineered for elite performance training.",
  },
];

const testimonials = [
  {
    name: "Alex Carter",
    text: "IronForge completely transformed my strength and confidence.",
  },

  {
    name: "Sarah Lee",
    text: "The trainers and atmosphere are absolutely world class.",
  },

  {
    name: "Michael Ross",
    text: "Best gym experience I have ever had in my entire life.",
  },
];

const gallery = [gym1, gym2, gym3];

const Home = () => {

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
        min-h-screen
        flex items-center justify-center
        overflow-hidden
        ">

          {/* BG IMAGE */}

          <img
            src={heroImg}
            alt="Hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover object-center
            scale-100
            "
          />

          {/* OVERLAYS */}

          <div className="absolute inset-0 bg-black/65" />

          <div className="
          absolute inset-0
          bg-gradient-to-b
          from-black/20
          via-black/50
          to-black
          " />

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.14),transparent_65%)]
          " />

          {/* GLOW */}

          <div className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[700px] h-[700px]
          bg-[#39FF14]/10
          blur-[140px]
          rounded-full
          " />

          {/* CONTENT */}

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          text-center
          pt-28
          ">

            {/* BADGE */}

            <motion.div
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
              inline-flex items-center gap-3
              px-5 py-2.5
              rounded-full
              bg-[#39FF14]/10
              border border-[#39FF14]/20
              text-[#39FF14]
              text-sm
              font-semibold
              mb-7
              backdrop-blur-xl
              "
            >

              <span className="
              w-2.5 h-2.5
              rounded-full
              bg-[#39FF14]
              animate-pulse
              " />

              NOW OPEN — 24/7 ACCESS

            </motion.div>

            {/* TITLE */}

            <motion.h1
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              xl:text-[85px]
              2xl:text-[95px]
              font-black
              uppercase
              tracking-tight
              leading-[1]
              mb-7
              max-w-5xl
              mx-auto
              "
            >

              Transform Your Body
              <br />

              <span className="
              text-[#39FF14]
              drop-shadow-[0_0_35px_rgba(57,255,20,0.8)]
              ">
                Transform Your Life
              </span>

            </motion.h1>

            {/* TEXT */}

            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
              text-gray-300
              text-base md:text-lg
              max-w-3xl
              mx-auto
              leading-relaxed
              mb-10
              "
            >

              Step into IronForge where champions are built.
              Experience elite trainers, premium equipment,
              immersive workout systems, and a powerful
              community pushing you beyond your limits.

            </motion.p>

            {/* BUTTONS */}

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
              flex flex-wrap
              items-center justify-center
              gap-5
              "
            >

              <Link
                to="/pricing"
                className="
                px-8 py-4
                rounded-2xl
                bg-[#39FF14]
                text-black
                font-black
                uppercase
                tracking-widest
                shadow-[0_0_35px_rgba(57,255,20,0.45)]
                hover:scale-105
                transition-all duration-300
                "
              >
                Join Now
              </Link>

              <Link
                to="/contact"
                className="
                px-8 py-4
                rounded-2xl
                border border-[#39FF14]/30
                text-[#39FF14]
                font-black
                uppercase
                tracking-widest
                hover:bg-[#39FF14]/10
                hover:border-[#39FF14]
                transition-all duration-300
                "
              >
                Free Trial
              </Link>

            </motion.div>

            {/* MEMBERS */}

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="
              mt-14
              flex flex-col md:flex-row
              items-center justify-center
              gap-5
              "
            >

              <div className="flex -space-x-4">

                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="
                    w-12 h-12
                    rounded-full
                    border-2 border-black
                    overflow-hidden
                    "
                  >

                    <img
                      src={gym1}
                      alt=""
                      className="w-full h-full object-cover"
                    />

                  </div>
                ))}

              </div>

              <p className="text-gray-300 text-sm md:text-base">

                <span className="text-white font-bold">
                  5,000+
                </span>{" "}

                members already transforming their lives

              </p>

            </motion.div>

          </div>

        </section>

        {/* ================================================= */}
        {/* STATS */}
        {/* ================================================= */}

        <section className="
        py-20
        bg-[#0d0d0d]
        border-y border-white/5
        relative overflow-hidden
        ">

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.08),transparent_70%)]
          " />

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            grid grid-cols-2 md:grid-cols-4
            gap-6 md:gap-10
            ">

              {stats.map((item, index) => (

                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="
                  text-center
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-7
                  hover:border-[#39FF14]/30
                  hover:-translate-y-2
                  transition-all duration-500
                  "
                >

                  <h2 className="
                  text-4xl md:text-5xl
                  font-black
                  text-[#39FF14]
                  mb-3
                  ">

                    <CountUp
                      end={item.number}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />

                    {item.suffix}

                  </h2>

                  <p className="
                  text-gray-400
                  uppercase
                  tracking-[2px]
                  text-xs md:text-sm
                  font-semibold
                  ">

                    {item.text}

                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* PROGRAMS */}
        {/* ================================================= */}

        <section className="py-28">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-6xl
              font-black
              uppercase
              mb-5
              ">

                Forged{" "}

                <span className="text-[#39FF14]">
                  Programs
                </span>

              </h2>

              <p className="
              text-gray-400
              max-w-2xl
              mx-auto
              text-lg
              ">

                Battle-tested systems crafted to unlock your strongest self.

              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

              {programs.map((item, index) => (

                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  overflow-hidden
                  group
                  hover:border-[#39FF14]/30
                  transition-all duration-500
                  "
                >

                  <div className="overflow-hidden">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="
                      w-full h-72
                      object-cover
                      group-hover:scale-110
                      transition-all duration-700
                      "
                    />

                  </div>

                  <div className="p-7">

                    <h3 className="
                    text-2xl
                    font-black
                    uppercase
                    mb-4
                    ">

                      {item.title}

                    </h3>

                    <p className="
                    text-gray-400
                    leading-relaxed
                    mb-6
                    ">

                      {item.desc}

                    </p>

                    <Link
                      to="/programs"
                      className="
                      block text-center
                      w-full py-4
                      rounded-2xl
                      border border-[#39FF14]/30
                      text-[#39FF14]
                      font-black
                      uppercase
                      tracking-widest
                      hover:bg-[#39FF14]/10
                      transition-all duration-300
                      "
                    >
                      Explore Program
                    </Link>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* PRODUCTS */}
        {/* ================================================= */}

        <section className="
        py-28
        bg-[#0d0d0d]
        relative overflow-hidden
        ">

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_top_right,rgba(57,255,20,0.08),transparent_40%)]
          " />

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-6xl
              font-black
              uppercase
              mb-5
              ">

                Forged{" "}

                <span className="text-[#39FF14]">
                  Gear
                </span>

              </h2>

              <p className="
              text-gray-400
              text-lg
              max-w-2xl
              mx-auto
              ">

                Premium supplements and equipment trusted by elite athletes.

              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-8">

              {products.map((product, index) => (

                <motion.div
                  key={product.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  overflow-hidden
                  group
                  hover:border-[#39FF14]/30
                  transition-all duration-500
                  "
                >

                  <div className="overflow-hidden bg-black">

                    <img
                      src={product.image}
                      alt={product.title}
                      className="
                      w-full h-[320px]
                      object-contain
                      p-8
                      group-hover:scale-110
                      transition-all duration-700
                      "
                    />

                  </div>

                  <div className="p-8">

                    <span className="
                    inline-flex
                    px-4 py-1.5
                    rounded-full
                    bg-[#39FF14]/10
                    border border-[#39FF14]/20
                    text-[#39FF14]
                    text-xs
                    uppercase
                    tracking-widest
                    mb-5
                    ">

                      {product.category}

                    </span>

                    <h3 className="
                    text-3xl
                    font-black
                    uppercase
                    mb-4
                    ">

                      {product.title}

                    </h3>

                    <p className="
                    text-gray-400
                    leading-relaxed
                    mb-6
                    ">

                      {product.desc}

                    </p>

                    <div className="
                    flex items-center gap-4
                    mb-8
                    ">

                      <span className="
                      text-4xl
                      font-black
                      text-[#39FF14]
                      ">

                        {product.price}

                      </span>

                      <span className="
                      text-gray-500
                      line-through
                      text-xl
                      ">

                        {product.oldPrice}

                      </span>

                    </div>

                    <div className="flex gap-4 flex-wrap">

                      <Link
                        to="/products"
                        className="
                        flex-1 text-center
                        py-4
                        rounded-2xl
                        bg-[#39FF14]
                        text-black
                        font-black
                        uppercase
                        tracking-widest
                        hover:scale-[1.03]
                        transition-all duration-300
                        "
                      >
                        Buy Now
                      </Link>

                      <button className="
                      flex-1
                      py-4
                      rounded-2xl
                      border border-[#39FF14]/30
                      text-[#39FF14]
                      font-black
                      uppercase
                      tracking-widest
                      hover:bg-[#39FF14]/10
                      transition-all duration-300
                      ">
                        Add To Cart
                      </button>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* GALLERY */}
        {/* ================================================= */}

        <section className="py-28">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-6xl
              font-black
              uppercase
              mb-5
              ">

                Inside The{" "}

                <span className="text-[#39FF14]">
                  Forge
                </span>

              </h2>

            </div>

            <div className="grid md:grid-cols-3 gap-6">

              {gallery.map((img, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="
                  overflow-hidden
                  rounded-3xl
                  border border-white/10
                  group
                  "
                >

                  <img
                    src={img}
                    alt=""
                    className="
                    w-full h-[400px]
                    object-cover
                    group-hover:scale-110
                    transition-all duration-700
                    "
                  />

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* APP SECTION */}
        {/* ================================================= */}

        <section className="
        py-28
        bg-[#0d0d0d]
        relative overflow-hidden
        ">

          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.08),transparent_65%)]
          " />

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            grid lg:grid-cols-2
            gap-16
            items-center
            ">

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >

                <div className="
                inline-flex items-center gap-2
                px-5 py-2
                rounded-full
                bg-[#39FF14]/10
                border border-[#39FF14]/20
                text-[#39FF14]
                mb-6
                ">

                  Mobile App

                </div>

                <h2 className="
                text-4xl md:text-6xl
                font-black
                uppercase
                leading-tight
                mb-6
                ">

                  Forge On The{" "}

                  <span className="text-[#39FF14]">
                    Go
                  </span>

                </h2>

                <p className="
                text-gray-400
                text-lg
                leading-relaxed
                mb-8
                max-w-xl
                ">

                  Book classes, track workouts,
                  scan gym QR codes, and monitor
                  your progress from anywhere.

                </p>

                <div className="flex flex-wrap gap-5">

                  <button className="
                  px-8 py-4
                  rounded-2xl
                  bg-[#39FF14]
                  text-black
                  font-black
                  uppercase
                  tracking-widest
                  hover:scale-105
                  transition-all duration-300
                  ">
                    App Store
                  </button>

                  <button className="
                  px-8 py-4
                  rounded-2xl
                  border border-[#39FF14]/30
                  text-[#39FF14]
                  font-black
                  uppercase
                  tracking-widest
                  hover:bg-[#39FF14]/10
                  transition-all duration-300
                  ">
                    Google Play
                  </button>

                </div>

              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex justify-center"
              >

                <img
                  src={appImg}
                  alt="App"
                  className="
                  w-[280px] md:w-[340px]
                  drop-shadow-[0_0_45px_rgba(57,255,20,0.3)]
                  "
                />

              </motion.div>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* TESTIMONIALS */}
        {/* ================================================= */}

        <section className="py-28">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="text-center mb-16">

              <h2 className="
              text-4xl md:text-6xl
              font-black
              uppercase
              mb-5
              ">

                Member{" "}

                <span className="text-[#39FF14]">
                  Stories
                </span>

              </h2>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

              {testimonials.map((item, index) => (

                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-8
                  hover:border-[#39FF14]/30
                  transition-all duration-500
                  "
                >

                  <div className="flex gap-1 mb-5">

                    {[1, 2, 3, 4, 5].map((i) => (
                      <i
                        key={i}
                        className="ri-star-fill text-[#39FF14] text-xl"
                      />
                    ))}

                  </div>

                  <p className="
                  text-gray-300
                  leading-relaxed
                  mb-8
                  ">

                    "{item.text}"

                  </p>

                  <h3 className="
                  text-2xl
                  font-black
                  uppercase
                  ">

                    {item.name}

                  </h3>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

      </main>

      <BackToTop />

    </div>
  );
};

export default Home;