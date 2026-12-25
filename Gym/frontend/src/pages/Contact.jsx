import { useEffect, useState } from "react";
import { motion } from "framer-motion";


import contactHero from "../assets/contact-hero.jpg";

const contactInfo = [
  {
    icon: "ri-map-pin-2-fill",
    title: "Visit Us",
    lines: ["Model Town", "Patiala, Punjab", "India"],
  },

  {
    icon: "ri-phone-fill",
    title: "Call Us",
    lines: ["+91 9876543210", "Mon - Sat", "5 AM - 11 PM"],
  },

  {
    icon: "ri-mail-fill",
    title: "Email Us",
    lines: [
      "info@ironforge.com",
      "support@ironforge.com",
      "Reply within 2 hours",
    ],
  },
];

const socialLinks = [
  {
    icon: "ri-instagram-line",
    url: "#",
  },

  {
    icon: "ri-facebook-fill",
    url: "#",
  },

  {
    icon: "ri-youtube-fill",
    url: "#",
  },

  {
    icon: "ri-twitter-x-fill",
    url: "#",
  },

  {
    icon: "ri-tiktok-fill",
    url: "#",
  },
];

const Contact = () => {
  const [formStatus, setFormStatus] = useState("idle");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // 🔥 INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 FORM SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formStatus === "loading") return;

    setFormStatus("loading");

    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      setFormStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setFormStatus("idle");
      }, 4000);

    } catch (err) {
      setFormStatus("error");

      setTimeout(() => {
        setFormStatus("idle");
      }, 4000);
    }
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden text-white">

     
      <main>

        {/* ================= HERO ================= */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

          {/* HERO IMAGE */}
          <img
            src={contactHero}
            alt="contact hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover object-center
            scale-110
            "
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/75" />

          {/* GREEN LIGHT */}
          <div className="
          absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.15),transparent_60%)]
          " />

          {/* PANEL */}
          <div
            className="
            absolute
            w-[90%]
            max-w-5xl
            h-[320px]
            border border-[#39FF14]/20
            bg-black/30
            backdrop-blur-sm
            shadow-[0_0_80px_rgba(57,255,20,0.18)]
            "
          />

          {/* CONTENT */}
          <div className="relative z-10 text-center px-4">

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

              {/* BADGE */}
              <div
                className="
                inline-flex
                items-center
                px-5 py-2
                rounded-full
                border border-[#39FF14]/20
                bg-[#39FF14]/10
                text-[#39FF14]
                text-sm
                font-medium
                mb-7
                "
              >
                We would love to hear from you
              </div>

              {/* TITLE */}
              <h1
                className="
                text-5xl md:text-7xl lg:text-8xl
                font-black
                uppercase
                leading-none
                tracking-tight
                mb-6
                "
              >
                Get In{" "}

                <span
                  className="
                  text-[#39FF14]
                  drop-shadow-[0_0_35px_rgba(57,255,20,0.8)]
                  "
                >
                  Touch
                </span>

              </h1>

              {/* TEXT */}
              <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
                Have questions about memberships,
                classes, or fitness goals?
                Our team is here for you.
              </p>

            </motion.div>

          </div>

        </section>

        {/* ================= INFO ================= */}
        <section className="py-20">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="grid md:grid-cols-3 gap-7">

              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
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
                    delay: index * 0.15,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="
                  relative
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-10
                  text-center
                  overflow-hidden
                  "
                >

                  {/* CARD GLOW */}
                  <div
                    className="
                    absolute inset-0
                    bg-gradient-to-b
                    from-[#39FF14]/5
                    to-transparent
                    opacity-0
                    hover:opacity-100
                    transition-all duration-500
                    "
                  />

                  {/* ICON */}
                  <div
                    className="
                    relative
                    w-20 h-20
                    mx-auto mb-6
                    rounded-2xl
                    flex items-center justify-center
                    bg-[#39FF14]/10
                    border border-[#39FF14]/20
                    shadow-[0_0_30px_rgba(57,255,20,0.18)]
                    "
                  >

                    <i
                      className={`${info.icon} text-[#39FF14] text-3xl`}
                    ></i>

                  </div>

                  {/* TITLE */}
                  <h3
                    className="
                    text-2xl
                    font-black
                    uppercase
                    mb-4
                    "
                  >
                    {info.title}
                  </h3>

                  {/* LINES */}
                  <div className="space-y-2">

                    {info.lines.map((line) => (
                      <p
                        key={line}
                        className="text-gray-400"
                      >
                        {line}
                      </p>
                    ))}

                  </div>

                </motion.div>
              ))}

            </div>

          </div>

        </section>

        {/* ================= FORM + MAP ================= */}
        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-4 md:px-6">

            <div className="grid lg:grid-cols-2 gap-10">

              {/* FORM */}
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
                transition={{
                  duration: 0.7,
                }}
                className="
                bg-[#111111]
                border border-white/10
                rounded-3xl
                p-8 md:p-10
                "
              >

                <h2
                  className="
                  text-4xl
                  font-black
                  uppercase
                  mb-3
                  "
                >
                  Send A{" "}

                  <span className="text-[#39FF14]">
                    Message
                  </span>

                </h2>

                <p className="text-gray-400 mb-8">
                  We usually respond within a few hours.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* NAME + EMAIL */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="
                        w-full
                        px-5 py-3.5
                        rounded-xl
                        bg-black
                        border border-white/5
                        text-white
                        focus:outline-none
                        focus:border-[#39FF14]
                        focus:shadow-[0_0_15px_rgba(57,255,20,0.2)]
                        transition-all
                        "
                      />

                    </div>

                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Email *
                      </label>

                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="
                        w-full
                        px-5 py-3.5
                        rounded-xl
                        bg-black
                        border border-white/5
                        text-white
                        focus:outline-none
                        focus:border-[#39FF14]
                        focus:shadow-[0_0_15px_rgba(57,255,20,0.2)]
                        transition-all
                        "
                      />

                    </div>

                  </div>

                  {/* PHONE + SUBJECT */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Phone
                      </label>

                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                        className="
                        w-full
                        px-5 py-3.5
                        rounded-xl
                        bg-black
                        border border-white/5
                        text-white
                        focus:outline-none
                        focus:border-[#39FF14]
                        focus:shadow-[0_0_15px_rgba(57,255,20,0.2)]
                        transition-all
                        "
                      />

                    </div>

                    <div>

                      <label className="block text-sm text-gray-400 mb-2">
                        Subject *
                      </label>

                      <select
                        required
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="
                        w-full
                        px-5 py-3.5
                        rounded-xl
                        bg-black
                        border border-white/5
                        text-white
                        focus:outline-none
                        focus:border-[#39FF14]
                        focus:shadow-[0_0_15px_rgba(57,255,20,0.2)]
                        transition-all
                        "
                      >

                        <option value="">
                          Select a topic
                        </option>

                        <option value="Membership">
                          Membership
                        </option>

                        <option value="Training">
                          Training
                        </option>

                        <option value="Products">
                          Products
                        </option>

                        <option value="General">
                          General
                        </option>

                      </select>

                    </div>

                  </div>

                  {/* MESSAGE */}
                  <div>

                    <label className="block text-sm text-gray-400 mb-2">
                      Message *
                    </label>

                    <textarea
                      required
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="
                      w-full
                      px-5 py-4
                      rounded-xl
                      bg-black
                      border border-white/5
                      text-white
                      resize-none
                      focus:outline-none
                      focus:border-[#39FF14]
                      focus:shadow-[0_0_15px_rgba(57,255,20,0.2)]
                      transition-all
                      "
                    />

                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={formStatus === "loading"}
                    className="
                    w-full
                    py-4
                    rounded-2xl
                    bg-[#39FF14]
                    text-black
                    font-black
                    uppercase
                    tracking-[0.2em]
                    hover:scale-[1.02]
                    transition-all duration-300
                    shadow-[0_0_30px_rgba(57,255,20,0.35)]
                    "
                  >

                    {formStatus === "loading"
                      ? "Sending..."
                      : "Send Message"}

                  </button>

                  {/* SUCCESS */}
                  {formStatus === "success" && (
                    <motion.p
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="text-[#39FF14] text-center"
                    >
                      Message sent successfully 🚀
                    </motion.p>
                  )}

                  {/* ERROR */}
                  {formStatus === "error" && (
                    <motion.p
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="text-red-400 text-center"
                    >
                      Something went wrong ❌
                    </motion.p>
                  )}

                </form>

              </motion.div>

              {/* MAP */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="
                bg-[#111111]
                border border-white/10
                rounded-3xl
                overflow-hidden
                p-3
                "
              >

                <iframe
                  title="Gym Location"
                  src="https://www.google.com/maps?q=Patiala,Punjab,India&output=embed"
                  className="
                  w-full
                  h-full
                  min-h-[550px]
                  rounded-2xl
                  "
                />

              </motion.div>

            </div>

          </div>

        </section>

        {/* ================= SOCIALS ================= */}
        <section className="pb-28">

          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">

            <h3
              className="
              text-3xl
              font-black
              uppercase
              mb-10
              "
            >
              Follow The{" "}

              <span className="text-[#39FF14]">
                Forge
              </span>

            </h3>

            <div className="flex justify-center gap-5 flex-wrap">

              {socialLinks.map((social) => (
                <motion.a
                  key={social.icon}
                  href={social.url}
                  whileHover={{
                    y: -6,
                    scale: 1.08,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="
                  w-16 h-16
                  rounded-2xl
                  bg-[#111111]
                  border border-white/10
                  flex items-center justify-center
                  text-gray-400
                  hover:text-[#39FF14]
                  hover:border-[#39FF14]/30
                  hover:shadow-[0_0_25px_rgba(57,255,20,0.2)]
                  transition-all duration-300
                  "
                >

                  <i
                    className={`${social.icon} text-3xl`}
                  ></i>

                </motion.a>
              ))}

            </div>

          </div>

        </section>

      </main>


    </div>
  );
};

export default Contact;