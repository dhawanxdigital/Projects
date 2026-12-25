import { useState } from 'react';

import contactHero from '../assets/contact-hero.jpg';

import emailjs from "@emailjs/browser";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name === 'message') {

      if (value.length <= 500) {

        setFormData({
          ...formData,
          [name]: value,
        });

        setCharCount(value.length);

      }

    } else {

      setFormData({
        ...formData,
        [name]: value,
      });

    }

  };

  // SEND MESSAGE

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // SAVE MESSAGE TO FIREBASE FIRST

      await addDoc(
        collection(db, "contactMessages"),
        {
          ...formData,
          createdAt: serverTimestamp(),
        }
      );

      // TRY EMAILJS

      try {

        await emailjs.send(

          import.meta.env.VITE_EMAILJS_SERVICE_ID,

          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,

          formData,

          import.meta.env.VITE_EMAILJS_PUBLIC_KEY

        );

      } catch (emailError) {

        console.log(
          "EmailJS Error:",
          emailError
        );

      }

      alert("Message sent successfully");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setCharCount(0);

    } catch (error) {

      console.log(error);

      alert("Failed to send message");

    }

  };

  // CONTACT INFO

  const contactInfo = [

    {
      icon: 'ri-map-pin-line',
      title: 'Visit Us',
      details: [
        'Savoria Fine Dining',
        'Chandigarh, India',
      ],
    },

    {
      icon: 'ri-phone-line',
      title: 'Call Us',
      details: [
        '+91 98765 43210',
        '+91 98765 11111',
      ],
    },

    {
      icon: 'ri-mail-line',
      title: 'Email Us',
      details: [
        'hello@savoria.com',
        'support@savoria.com',
      ],
    },

    {
      icon: 'ri-time-line',
      title: 'Opening Hours',
      details: [
        'Mon - Fri : 11AM - 11PM',
        'Sat - Sun : 10AM - 12AM',
      ],
    },

  ];

  return (

    <main className="min-h-screen bg-gradient-to-br from-[#faf7f2] via-white to-[#f3ede5] overflow-hidden">

      {/* HERO */}

      <section className="relative h-[420px] md:h-[500px] flex items-center justify-center overflow-hidden">

        <div className="absolute inset-0">

          <img
            src={contactHero}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

        </div>

        <div className="relative z-10 text-center px-4 transition-all duration-700">

          <span className="inline-block px-5 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm mb-5">

            Get in Touch

          </span>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-5">

            Contact Us

          </h1>

          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">

            We would love to hear from you.
            Reach out for reservations,
            inquiries or just to say hello.

          </p>

        </div>

      </section>

      {/* CONTENT */}

      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT */}

          <div className="transition-all duration-700">

            <span className="text-brand-orange uppercase tracking-widest text-sm font-semibold">

              Send A Message

            </span>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark mt-3 mb-6">

              We are Here to Help

            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Your Name

                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none bg-white shadow-sm"
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Email Address

                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none bg-white shadow-sm"
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">

                  Your Message

                </label>

                <textarea
                  rows="6"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none resize-none bg-white shadow-sm"
                ></textarea>

                <p className="text-xs text-gray-400 mt-2">

                  {charCount}/500 characters

                </p>

              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-2xl font-semibold hover:scale-[1.02] hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >

                <i className="ri-send-plane-line"></i>

                Send Message

              </button>

            </form>

            {/* MINI GOOGLE MAP */}

            <div className="mt-10 bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden">

              {/* TOP */}

              <div className="p-6 border-b border-gray-100 flex items-center justify-between">

                <div>

                  <h3 className="font-bold text-2xl text-brand-dark mb-1">

                    Find Us Here

                  </h3>

                  <p className="text-gray-500 text-sm">

                    Savoria Fine Dining • Chandigarh

                  </p>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">

                  <i className="ri-map-pin-line text-3xl text-brand-orange"></i>

                </div>

              </div>

              {/* MAP */}

              <div className="h-[280px] w-full">

                <iframe
                  title="Savoria Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13716.77748331289!2d76.779417!3d30.733315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fedaa5f5d57df%3A0x6b17d4b8f8cdb0d7!2sChandigarh!5e0!3m2!1sen!2sin!4v1715700000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="transition-all duration-700">

            <div className="sticky top-28">

              {/* PREMIUM CARD */}

              <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827] p-10 shadow-2xl mb-8">

                <div className="absolute -top-16 -right-16 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>

                <div className="relative z-10">

                  <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full text-sm text-orange-200 mb-6">

                    <i className="ri-customer-service-2-line"></i>

                    Premium Support

                  </span>

                  <h3 className="font-serif text-4xl font-bold text-white mb-5">

                    Let’s Connect

                  </h3>

                  <p className="text-gray-300 leading-relaxed text-lg">

                    Whether you want reservations,
                    event bookings, catering services
                    or support — our team is always
                    ready to help.

                  </p>

                </div>

              </div>

              {/* CONTACT INFO */}

              <div className="grid sm:grid-cols-2 gap-5">

                {contactInfo.map((item, index) => (

                  <div
                    key={index}
                    className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
                  >

                    <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mb-5">

                      <i className={`${item.icon} text-3xl text-brand-orange`}></i>

                    </div>

                    <h4 className="font-bold text-2xl text-brand-dark mb-4">

                      {item.title}

                    </h4>

                    <div className="space-y-2">

                      {item.details.map((detail, i) => (

                        <p
                          key={i}
                          className="text-gray-500 leading-relaxed"
                        >

                          {detail}

                        </p>

                      ))}

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}