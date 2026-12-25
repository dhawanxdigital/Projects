import { motion } from "framer-motion";
import { useState, useEffect } from "react";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

import about from "../assets/about.jpeg";
import g1 from "../assets/g1.jfif";
import g2 from "../assets/g2.jfif";
import g3 from "../assets/g3.jfif";
import g4 from "../assets/g4.jfif";

import logo from "../assets/logo.png";
import chairman from "../assets/chairman.jpeg";
import principal from "../assets/principal.jpeg";

export default function Home() {

  const slides = [banner1, banner2, banner3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-[#F8FAFC]">

      {/* HERO */}
      <div className="relative h-[520px] overflow-hidden">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-[#0F172A]/75 flex flex-col items-center justify-center text-white text-center">

          {/* LOGO */}
          <motion.img
            src={logo}
            className="h-28 mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.h1 
            initial={{ y: 40, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="text-5xl font-bold"
          >
            Sanskriti Public School
          </motion.h1>

          <p className="text-[#FACC15] mt-2 text-lg">Khandra, Panipat</p>
        </div>
      </div>

      {/* ABOUT US */}
      <section className="max-w-7xl mx-auto px-10 py-20 grid md:grid-cols-2 gap-14">
        <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}>
          <h2 className="text-3xl font-bold text-[#1E40AF] mb-4">About Us</h2>

          <p className="italic mb-4">
            “Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, Knowledge makes you great.”
          </p>

          <p>The Sanskriti Public School is devoted towards character building and all-round personality development covering area of -</p>

          <ul className="mt-4 space-y-1">
            <li>• Confidence Building</li>
            <li>• Fluency</li>
            <li>• Leadership</li>
            <li>• Physical Development</li>
          </ul>

          <p className="mt-4">
            Our primary goal is to make a conscious effort to link group of students to one another across the world and thus initiate understanding of global issues. We provide novel sports facilities and plethora of co-curricular activities to ensure a synchronized growth of a child’s body, mind and soul besides keeping them very much attached to the elementary roots of Indian culture and ethos while developing in them the global outlook on life.
          </p>
        </motion.div>

        <motion.img src={about} className="rounded-xl shadow-lg" />
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-10">
          <h2 className="text-3xl font-bold text-[#1E40AF] mb-4">Why Choose Us</h2>
          <p>
            The school comes with an uncompromising commitment. It aims to achieve specific, measurable,
            observable and quantifiable results among all aspirants/students. Because the School has a vision
            to provide value based education to young minds and provide a dynamic learning environment.
            However, the School aegis for every student which strives for excellence through active learning
            and education. Moreover, the School has the core committed faculty which has come from
            accomplished backgrounds with vast experience.
          </p>
        </div>
      </section>

      {/* OUR VIEWS */}
      <section className="bg-[#1E40AF] py-20 text-white">
        <h2 className="text-center text-3xl font-bold mb-10">Our Views</h2>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-10">

          {/* CHAIRPERSON */}
          <motion.div whileHover={{ scale: 1.03 }} className="bg-white text-gray-800 p-8 rounded-xl shadow-lg">
            <img src={chairman} className="h-28 w-28 rounded-full mx-auto mb-4 object-cover" />
            <h3 className="font-bold text-[#1E40AF] text-xl text-center mb-2">Chairperson Message</h3>

            <p className="italic text-center">"Somewhere, something incredible is waiting to be know." – Carl Sagan</p>

            <p className="mt-4 text-sm">
              I came across this amazing quote quite suddenly when I was looking for some information in the
              internet and realized how relevant it is for all of us: children, parents and teachers. There is
              never any point in the life of a person when he can sit back and say “There is nothing more to
              learn...”
            </p>

            <p className="mt-4 text-center font-semibold">– Mr. Karamveer Chopra</p>
          </motion.div>

          {/* PRINCIPAL */}
          <motion.div whileHover={{ scale: 1.03 }} className="bg-[#FACC15] text-gray-900 p-8 rounded-xl shadow-lg">
            <img src={principal} className="h-28 w-28 rounded-full mx-auto mb-4 object-cover" />
            <h3 className="font-bold text-xl text-center mb-2">Principal Message</h3>

            <p className="italic text-center">“Children must be taught how to think, not what to think” – Margaret Mead</p>

            <p className="mt-4 text-sm">
              We Believe in the perfection that exists in each individual and that can be manifested through
              the right guidance on the part of the school. There is a spark of genius in every student which
              needs a teacher to kindle it...
            </p>

            <p className="mt-4 text-center font-semibold">– Jyoti Gehlawat</p>
          </motion.div>

        </div>
      </section>

      {/* CIRCULAR */}
      <section className="py-16 bg-white text-center">
        <h2 className="text-2xl font-bold text-[#1E40AF]">Latest Circulars</h2>
        <div className="mt-4 inline-block bg-[#FACC15] px-10 py-4 rounded-full font-bold shadow">
          Admission Open For Session 2025–26
        </div>
      </section>

     {/* MEMORABLE MOMENTS */}
<section className="py-20 bg-[#F8FAFC]">
  <h2 className="text-center text-3xl font-bold text-[#1E40AF] mb-12">
    Memorable Moments
  </h2>

  <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 px-10">

    {/* Large vertical image */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="md:row-span-2 overflow-hidden rounded-xl shadow-lg"
    >
      <img
        src={g2}
        className="w-full h-full object-cover hover:scale-110 transition duration-700"
      />
    </motion.div>

    {/* Top right */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-xl shadow-lg"
    >
      <img
        src={g1}
        className="w-full h-60 object-cover hover:scale-110 transition duration-700"
      />
    </motion.div>

    {/* Middle right */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-xl shadow-lg"
    >
      <img
        src={g3}
        className="w-full h-60 object-cover hover:scale-110 transition duration-700"
      />
    </motion.div>

    {/* Bottom right */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="md:col-span-2 overflow-hidden rounded-xl shadow-lg"
    >
      <img
        src={g4}
        className="w-full h-72 object-cover hover:scale-110 transition duration-700"
      />
    </motion.div>

  </div>
</section>

    </div>
  );
}
