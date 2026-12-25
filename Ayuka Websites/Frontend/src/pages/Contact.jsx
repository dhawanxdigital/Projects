import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="bg-[#F9FAFB] py-24 md:py-28 px-4 md:px-0">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#020617]">
          Get In Touch With Ayuka
        </h1>
        <p className="mt-4 md:mt-6 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
          Have a project in mind or need support? We’d love to hear from you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16">

        {/* Left */}
        <div className="space-y-6 md:space-y-10">

          {[{
            icon: <FaMapMarkerAlt />,
            title: "Office Location",
            value: "Gohana, Haryana"
          },{
            icon: <FaPhoneAlt />,
            title: "Call Us",
            value: "+91 9050404553"
          },{
            icon: <FaEnvelope />,
            title: "Email",
            value: "hr@ayukadevelopers.com\nsupport@ayukadevelopers.com"
          }].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="flex items-center gap-5 bg-white p-6 md:p-8 rounded-2xl shadow-lg"
            >
              <div className="text-[#38BDF8] text-2xl md:text-3xl">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-base md:text-lg text-[#020617]">
                  {item.title}
                </h4>
                {item.value.split("\n").map((v, idx) => (
                  <p key={idx} className="text-gray-600 text-sm md:text-base">
                    {v}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Social */}
          <div className="flex justify-center md:justify-start gap-6 pt-4">
            <a href="https://www.facebook.com/ayukadevelopers" className="bg-[#38BDF8] p-4 rounded-full text-white hover:scale-110 transition">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/ayukadevelopers" className="bg-[#020617] p-4 rounded-full text-white hover:scale-110 transition">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Right – Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 md:p-12 rounded-3xl shadow-xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#020617] mb-6 md:mb-8">
            Send Us a Message
          </h2>

          <form className="space-y-5 md:space-y-6">
            {["Your Name", "Your Mobile Number", "Your Email"].map((p, i) => (
              <input
                key={i}
                className="w-full border px-4 md:px-5 py-3 md:py-4 rounded-xl focus:ring-2 focus:ring-[#38BDF8]"
                placeholder={p}
              />
            ))}

            <textarea
              rows="4"
              className="w-full border px-4 md:px-5 py-3 md:py-4 rounded-xl focus:ring-2 focus:ring-[#38BDF8]"
              placeholder="Tell us about your project"
            />

            <button className="w-full bg-[#38BDF8] text-[#020617] py-3 md:py-4 rounded-xl font-bold hover:scale-105 transition">
              Submit Message
            </button>
          </form>
        </motion.div>

      </div>

      {/* Map */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 mt-20 md:mt-24">
        <div className="rounded-3xl overflow-hidden shadow-xl h-[300px] md:h-[420px]">
          <iframe
  title="Ayuka Developers Location"
  src="https://maps.google.com/maps?q=Gohana%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"
  className="w-full h-full border-0"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

        </div>
      </div>

    </div>
  );
}
