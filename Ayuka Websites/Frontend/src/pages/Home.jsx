import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import Lottie from "lottie-react";

import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

import rocket from "../assets/rocket.json";
import teamwork from "../assets/teamwork.json";

import client1 from "../assets/client1.jpg";
import client2 from "../assets/client2.jpg";
import client3 from "../assets/client3.jpg";

export default function Home() {

  const slides = useMemo(() => [hero1, hero2, hero3], []);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div className="bg-[#F9FAFB] overflow-x-hidden">

      {/* HERO SLIDER */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Ayuka banner ${i + 1}`}
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/80 to-[#020617]/40 flex items-center">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center text-white">

            <motion.div
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                We Build <span className="text-[#38BDF8]">Digital Experiences</span><br />
                That Drive Growth
              </h1>

              <p className="mt-6 text-gray-300 text-lg">
                Ayuka Developers creates websites, software, and mobile apps that help
                businesses grow faster and smarter.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="bg-[#38BDF8] text-[#020617] px-8 py-4 rounded-lg font-semibold hover:scale-105 transition"
                >
                  Get Started
                </a>
                <a
                  href="/services"
                  className="border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#020617] transition"
                >
                  Our Services
                </a>
              </div>
            </motion.div>

            <div className="w-full max-w-md mx-auto hidden md:block">
              <Lottie animationData={rocket} />
            </div>

          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-[#020617] mb-6">
              Who We Are
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Ayuka Developers is a technology-driven company that builds powerful digital
              products for startups, enterprises, and growing businesses. We combine design,
              engineering, and strategy to deliver solutions that drive measurable results.
            </p>

            <p className="mt-4 text-gray-600">
              Our mission is simple: help companies succeed online by building fast,
              scalable, and visually stunning digital products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md mx-auto"
          >
            <Lottie animationData={teamwork} />
          </motion.div>

        </div>
      </section>

      {/* DIFFERENT */}
      <section className="bg-[#F1F5F9] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-3xl font-bold mb-10 text-[#020617]">
              What Makes Us Different
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Business Driven Design",
                "Fast Delivery",
                "Custom Built Software",
                "Modern Tech Stack",
                "24/7 Support",
                "Long-Term Partnership",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6 }}
                  className="bg-white p-6 rounded-xl shadow"
                >
                  <h3 className="text-[#38BDF8] font-bold">{item}</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Solutions designed for performance and growth.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-md mx-auto hidden md:block">
            <Lottie animationData={rocket} />
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl font-bold text-center mb-16">
            What Our Clients Say
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { img: client1, name: "Rahul Sharma" },
              { img: client2, name: "Neha Verma" },
              { img: client3, name: "Amit Patel" },
            ].map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-[#F8FAFC] p-8 rounded-2xl shadow"
              >
                <img
                  src={c.img}
                  alt={c.name}
                  className="h-16 w-16 rounded-full mb-4 object-cover"
                />
                <p className="text-gray-600">
                  “Ayuka Developers delivered our project on time with excellent quality.
                  Their team is professional and very supportive.”
                </p>
                <h4 className="mt-4 font-semibold text-[#38BDF8]">
                  {c.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#020617] to-[#1E293B] py-24 text-center text-white">
        <h2 className="text-4xl font-bold">Let’s Build Something Amazing</h2>
        <p className="mt-4 text-gray-400">Tell us your idea and we’ll make it real.</p>

        <a
          href="/contact"
          className="inline-block mt-10 bg-[#38BDF8] text-[#020617] px-10 py-4 rounded-full font-bold hover:scale-105 transition"
        >
          Contact Our Team
        </a>
      </section>

    </div>
  );
}
