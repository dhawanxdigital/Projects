import { motion } from "framer-motion";

import a1 from "../assets/a1.jfif";
import a2 from "../assets/a2.jfif";
import a3 from "../assets/a3.jfif";
import a4 from "../assets/a4.jfif";

import e1 from "../assets/e1.jpg";
import e2 from "../assets/e2.jfif";
import e3 from "../assets/e3.jfif";
import e4 from "../assets/e4.jfif";

export default function Gallery() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* Header */}
      <div className="bg-[#0F172A] py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Gallery</h1>
        <p className="text-[#FACC15] mt-2">Activities & Events</p>
      </div>

      {/* ACTIVITIES */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <h2 className="text-3xl font-bold text-[#1E40AF] mb-10">Activities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-[240px]">

          {[a1, a2, a3, a4].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`overflow-hidden rounded-xl shadow-lg
                ${i === 1 ? "md:row-span-2" : ""}`}   // second image becomes tall card
            >
              <img
                src={img}
                alt="School Activity"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}

        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl font-bold text-[#1E40AF] mb-10">Events</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[e1, e2, e3, e4].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="overflow-hidden rounded-xl shadow-lg"
              >
                <img
                  src={img}
                  alt="School Event"
                  className="w-full h-56 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
