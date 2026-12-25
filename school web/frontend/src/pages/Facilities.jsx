import { motion } from "framer-motion";

import f1 from "../assets/f1.jpeg";
import f2 from "../assets/f2.jpeg";
import f3 from "../assets/f3.jpeg";
import f4 from "../assets/f4.jpeg";

export default function Facilities() {

  const facilities = [
    "School in 5.25 Acres of land with lush green environment",
    "Experienced, qualified & dedicated staff",
    "CCTV cameras in all classrooms for surveillance of the students",
    "A school of learners",
    "A great place to be and to learn",
    "Well equipped labs",
    "Strive for excellence in Academic, Sports and skills",
    "Provide the best infrastructure and technology in emerging fields of study and knowledge",
    "Affordable fee"
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen">

      {/* HEADER */}
      <div className="bg-[#0F172A] py-20 text-center text-white">
        <h1 className="text-4xl font-bold">Facilities Offered</h1>
        <p className="text-[#FACC15] mt-2">Sanskriti Public School, Khandra</p>
      </div>

      {/* FACILITIES LIST */}
      <section className="max-w-6xl mx-auto px-8 py-20 space-y-6">
        {facilities.map((item, index) => (
          <motion.div
            key={index}
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white shadow-md rounded-xl p-5 flex items-center gap-4 border-l-8 border-[#1E40AF] hover:shadow-xl transition"
          >
            <div className="bg-[#FACC15] text-[#0F172A] h-10 w-10 rounded-full flex items-center justify-center font-bold">
              ✓
            </div>
            <p className="text-gray-800 text-lg">{item}</p>
          </motion.div>
        ))}
      </section>

      {/* GALLERY */}
      <section className="max-w-7xl mx-auto px-10 pb-20">
        <h2 className="text-3xl font-bold text-[#1E40AF] mb-8 text-center">
          Our Learning Environment
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[f1, f2, f3, f4].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              whileHover={{ scale: 1.08 }}
              className="rounded-xl shadow-lg object-cover h-56 w-full"
            />
          ))}
        </div>
      </section>

    </div>
  );
}
