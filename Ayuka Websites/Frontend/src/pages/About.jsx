import { motion } from "framer-motion";
import aboutImg from "../assets/about.jpg";
import whyImg from "../assets/why.jpg";
import hero1 from "../assets/hero2.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
};

export default function About() {
  return (
    <div className="bg-[#F9FAFB] overflow-x-hidden">

      {/* HERO */}
      <section
        className="relative h-[85vh] min-h-[600px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: `url(${hero1})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 to-[#020617]/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center text-white">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              About <span className="text-[#38BDF8]">Ayuka Developers</span>
            </h1>

            <p className="mt-6 text-lg text-gray-300 max-w-xl">
              A technology company that transforms ideas into powerful digital solutions
              through innovation, creativity, and a strong focus on real-world business growth.
            </p>

            <a
              href="/contact"
              className="inline-block mt-8 bg-[#38BDF8] text-[#020617] px-8 py-4 rounded-lg font-semibold hover:scale-105 transition"
            >
              Work With Us
            </a>
          </motion.div>

          <motion.img
            src={aboutImg}
            alt="Ayuka Developers Team"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-3xl shadow-2xl object-cover w-full h-[420px] hidden md:block"
          />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-[#020617]">
              Our Story
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Ayuka Developers started with a simple goal — to help businesses succeed
              using technology. Over the years, we have grown into a full-service
              digital solutions company delivering websites, mobile apps and
              custom software for clients across industries.
              <br /><br />
              Our team of designers, developers and strategists work together
              to build products that are scalable, secure and designed for business success.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-[#F1F5F9] p-10 rounded-3xl shadow-xl"
          >
            <h3 className="text-2xl font-bold text-[#38BDF8] mb-4">
              What We Believe
            </h3>
            <p className="text-gray-700 text-lg">
              We believe great software is built by understanding people, business goals,
              and technology — not just by writing code.
            </p>
          </motion.div>

        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#F1F5F9] py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-bold text-center mb-16 text-[#020617]"
          >
            Our Vision & Mission
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              "Customer First Approach",
              "Custom Built Solutions",
              "Strong Ethical Values",
              "Modern Technology",
              "Long Term Partnerships",
              "Reliable Delivery",
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold text-[#38BDF8] mb-2">
                  {item}
                </h3>
                <p className="text-gray-600">
                  We apply this principle to every project to deliver maximum value.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY AYUKA */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

          <motion.img
            src={whyImg}
            alt="Why choose Ayuka Developers"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl shadow-xl object-cover w-full h-[420px]"
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-[#020617]">
              Why Businesses Choose Ayuka
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We don’t just develop software — we partner with businesses to help them grow.
              Our focus on quality, transparent communication, and long-term support
              makes us different from traditional IT companies.
            </p>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
