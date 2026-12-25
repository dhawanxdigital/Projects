import { motion } from "framer-motion";
import Lottie from "lottie-react";

import coding from "../assets/coding.json";
import web from "../assets/webdesign.json";
import sms from "../assets/sms.json";
import mobile from "../assets/mobileapp.json";
import marketing from "../assets/marketing.json";
import support from "../assets/support.json";

const services = [
  {
    title: "Software Development",
    desc: "We specialize in customized software for billing, management, stock, payments and more. Our software is platform-independent and built with strong GUI for ease of use.",
    points: [
      "Excel import for bulk data",
      "Connected applications",
      "SMS & Email features",
      "Cross-platform compatibility"
    ],
    animation: coding
  },
  {
    title: "Website Designing",
    desc: "We create custom, responsive websites focused on both design and functionality. Our layouts are unique and built for all devices.",
    points: [
      "Custom UI layouts",
      "Responsive design",
      "Video, slider & media integration",
      "Content-focused structure"
    ],
    animation: web
  },
  {
    title: "Bulk SMS",
    desc: "We provide transactional and non-transactional SMS services with high delivery and reporting.",
    points: [
      "DND: 14 paise per SMS",
      "Non-DND: 11 paise per SMS",
      "Online customer portal",
      "Accurate delivery reports"
    ],
    animation: sms
  },
  {
    title: "App Development",
    desc: "We develop mobile apps for multiple platforms with modern UI, strong performance and easy user experience.",
    points: [
      "Android & cross-platform",
      "User-friendly UI",
      "Stable & secure structure",
      "Optimized performance"
    ],
    animation: mobile
  },
  {
    title: "Digital Marketing",
    desc: "We promote your business using ads, banners, videos and modern marketing strategies.",
    points: [
      "Business promotion",
      "Creative campaigns",
      "Trend-based marketing",
      "Result-driven strategy"
    ],
    animation: marketing
  },
  {
    title: "Helpdesk Support",
    desc: "We provide continuous helpdesk support to ensure smooth operation of all systems.",
    points: [
      "Client support",
      "Issue tracking",
      "Fast resolution",
      "Dedicated team"
    ],
    animation: support
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

export default function Services() {
  return (
    <div className="bg-[#F9FAFB] overflow-x-hidden">

      {/* Page Heading */}
      <section className="pt-28 pb-20 text-center px-6">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold text-[#1E40AF]"
        >
          Our Services
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-4 text-gray-600 max-w-3xl mx-auto"
        >
          We provide technology solutions designed to help businesses grow, scale and succeed.
        </motion.p>
      </section>

      {/* Service Sections */}
      <div className="space-y-28 pb-28">

        {services.map((service, i) => (
          <motion.section
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.05 }}
            className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center"
          >

            {/* Lottie */}
            <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-10 rounded-3xl shadow-xl"
              >
                <Lottie animationData={service.animation} />
              </motion.div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E40AF] mb-6">
                {service.title}
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {service.desc}
              </p>

              <ul className="space-y-4 text-gray-700">
                {service.points.map((p, idx) => (
                  <li key={idx} className="flex gap-3 items-center">
                    <span className="text-[#1E40AF] text-xl">✔</span> {p}
                  </li>
                ))}
              </ul>
            </div>

          </motion.section>
        ))}

      </div>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#020617] to-[#1E293B] py-24 text-center text-white px-6">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          Let’s Build Your Next Digital Product
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-4 text-gray-300"
        >
          Tell us your idea and we’ll make it real.
        </motion.p>

        <motion.a
          href="/contact"
          whileHover={{ scale: 1.1 }}
          className="inline-block mt-10 bg-[#38BDF8] text-[#020617] px-10 py-4 rounded-full font-bold"
        >
          Contact Our Team
        </motion.a>
      </section>

    </div>
  );
}
