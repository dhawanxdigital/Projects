import { useState } from "react";

import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Sparkles,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    details: ["support@cyberrig.com", "sales@cyberrig.com"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+1 (555) 123-4567", "Mon-Fri 9AM-6PM EST"],
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Tech Lane, Suite 400", "San Francisco, CA 94105"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon-Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
  },
];

function Contact() {

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {

    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  if (submitting) return;

  setSubmitting(true);

  try {

    await addDoc(
      collection(
        db,
        "contactMessages"
      ),
      {
        name:
          formState.name,

        email:
          formState.email,

        subject:
          formState.subject,

        message:
          formState.message,

        createdAt:
          serverTimestamp(),
      }
    );

    toast.success(
      "Message Sent Successfully"
    );

    setSubmitted(true);

    setFormState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {

      setSubmitted(false);

    }, 5000);

  } catch (error) {

    console.log(error);

    toast.error(
      "Failed To Send Message"
    );

  } finally {

    setSubmitting(false);

  }

};

  return (
    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -40, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[140px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HEADER */}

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
          className="text-center mb-20"
        >

          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(34,211,238,0.3)]"
          >

            <Sparkles className="w-10 h-10 text-white" />

          </motion.div>

          <h1 className="text-5xl md:text-6xl font-black mb-6">

            Get In{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Touch
            </span>

          </h1>

          <p className="text-gray-400 text-lg leading-8 max-w-2xl mx-auto">

            Have questions about building your dream PC?
            Our expert team is here to help you choose the
            perfect components and build your ultimate setup.

          </p>

        </motion.div>

        {/* CONTACT SECTION */}

        <div className="grid lg:grid-cols-3 gap-8 mb-20">

          {/* CONTACT INFO */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="space-y-6"
          >

            {contactInfo.map((info, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group bg-[#0B1020] border border-purple-500/20 rounded-2xl p-6"
              >

                <div className="flex items-start gap-5">

                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.1,
                    }}
                    className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0"
                  >

                    <info.icon className="w-6 h-6 text-cyan-400" />

                  </motion.div>

                  <div>

                    <h3 className="text-xl font-bold mb-3">
                      {info.title}
                    </h3>

                    {info.details.map((detail, i) => (

                      <p
                        key={i}
                        className="text-gray-400 leading-7"
                      >
                        {detail}
                      </p>

                    ))}

                  </div>

                </div>

              </motion.div>

            ))}

          </motion.div>

          {/* CONTACT FORM */}

          <motion.div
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
            className="lg:col-span-2"
          >

            <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden">

              <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-purple-500/10 blur-[100px]" />

              <div className="relative z-10">

                <h2 className="text-3xl font-bold mb-3">
                  Send Us A Message
                </h2>

                <p className="text-gray-400 mb-10">
                  Fill out the form below and we will get back to you within 24 hours.
                </p>

                {submitted ? (

                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    className="text-center py-16"
                  >

                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >

                      <CheckCircle className="w-20 h-20 text-cyan-400 mx-auto mb-6" />

                    </motion.div>

                    <h3 className="text-3xl font-bold mb-4">
                      Message Sent!
                    </h3>

                    <p className="text-gray-400 text-lg leading-8">
                      We have received your message and
                      will get back to you within 24 hours.
                    </p>

                  </motion.div>

                ) : (

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    data-readdy-form=""
                  >

                    <div className="grid sm:grid-cols-2 gap-6">

                      <div>

                        <label className="block text-sm text-gray-400 mb-3">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="w-full bg-[#111827] border border-purple-500/20 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                        />

                      </div>

                      <div>

                        <label className="block text-sm text-gray-400 mb-3">
                          Email Address *
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="w-full bg-[#111827] border border-purple-500/20 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                        />

                      </div>

                    </div>

                    <div>

                      <label className="block text-sm text-gray-400 mb-3">
                        Subject *
                      </label>

                      <select
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#111827] border border-purple-500/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 transition cursor-pointer"
                      >

                        <option value="">
                          Select a topic
                        </option>

                        <option value="build-help">
                          PC Build Help
                        </option>

                        <option value="order">
                          Order Inquiry
                        </option>

                        <option value="support">
                          Technical Support
                        </option>

                        <option value="warranty">
                          Warranty Claim
                        </option>

                        <option value="other">
                          Other
                        </option>

                      </select>

                    </div>

                    <div>

                      <label className="block text-sm text-gray-400 mb-3">
                        Message *
                      </label>

                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        rows={6}
                        maxLength={500}
                        required
                        placeholder="Tell us how we can help..."
                        className="w-full bg-[#111827] border border-purple-500/20 rounded-xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
                      />

                      <p className="text-xs text-gray-600 mt-2">
                        {formState.message.length}/500 characters
                      </p>

                    </div>

                    <motion.button
                      whileHover={{
                        scale: 1.03,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      type="submit"
                      disabled={submitting}
                      className="bg-purple-600 hover:bg-purple-700 transition px-10 py-4 rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                    >

                      {submitting ? (

                        "Sending..."

                      ) : (

                        <>

                          <Send className="w-5 h-5" />

                          Send Message

                        </>

                      )}

                    </motion.button>

                  </form>

                )}

              </div>

            </div>

          </motion.div>

        </div>

        {/* MAP */}

        <motion.div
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
          className="overflow-hidden rounded-3xl border border-purple-500/20"
        >

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086567118432!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000"
            width="100%"
            height="450"
            style={{
              border: 0,
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="CyberRig Location"
            className="w-full grayscale hover:grayscale-0 transition duration-700"
          />

        </motion.div>

      </div>

    </div>
  );
}

export default Contact;