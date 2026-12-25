import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import aboutHero from '../assets/about-hero.jpg';
import storyImg from '../assets/story-img.jpg';

import chef1 from '../assets/chief1.jpg';
import chef2 from '../assets/chief2.jpg';
import chef3 from '../assets/chief3.jpg';

export default function About() {

  function useScrollReveal() {

    const ref = useRef(null);

    const [visible, setVisible] = useState(false);

    useEffect(() => {

      const observer = new IntersectionObserver(
        ([entry]) => {

          if (entry.isIntersecting) {
            setVisible(true);
          }

        },
        {
          threshold: 0.15,
        }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => observer.disconnect();

    }, []);

    return {
      ref,
      visible,
    };

  }

  const story = useScrollReveal();
  const stats = useScrollReveal();
  const chefs = useScrollReveal();
  const why = useScrollReveal();

  return (
    <main className="min-h-screen bg-white overflow-hidden">

      {/* HERO */}

      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">

        <div className="absolute inset-0">

          <img
            src={aboutHero}
            alt="About Hero"
            className="w-full h-full object-cover scale-105 animate-[slowZoom_15s_linear_infinite_alternate]"
          />

          <div className="absolute inset-0 bg-brand-dark/75"></div>

        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">

          <div className="animate-fadeUp">

            <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold block mb-4">
              Our Story
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-white font-bold leading-tight mb-5">

              Crafted with

              <span className="text-brand-orange italic">
                {' '}Passion
              </span>

            </h1>

            <p className="text-white/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Since 2012, Savoria has been redefining fine dining —
              one extraordinary dish at a time.
            </p>

          </div>

        </div>

      </section>

      {/* STORY SECTION */}

      <section className="py-20 md:py-24 bg-[#FAF7F2]">

        <div
          ref={story.ref}
          className="max-w-7xl mx-auto px-4 md:px-8"
        >

          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">

            <div
              className={`transition-all duration-1000 ${
                story.visible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-16'
              }`}
            >

              <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold block mb-4">
                Who We Are
              </span>

              <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark leading-tight mb-6">

                A Decade of Culinary

                <span className="text-brand-orange italic">
                  {' '}Excellence
                </span>

              </h2>

              <p className="text-gray-600 leading-relaxed mb-5 text-sm md:text-base">
                Savoria was born from a simple belief:
                extraordinary food should be accessible to everyone.
                Founded in 2012 by Chef Marco Rossi and Elena,
                our restaurant started as a small 12-seat bistro.
              </p>

              <p className="text-gray-600 leading-relaxed mb-5 text-sm md:text-base">
                Today we serve over 500 dishes crafted from
                locally sourced seasonal ingredients.
                Every recipe celebrates the traditions of Italy,
                India and the Americas.
              </p>

              <p className="text-gray-600 leading-relaxed mb-8 text-sm md:text-base">
                We believe food is more than a meal —
                it is an experience filled with creativity,
                passion and unforgettable memories.
              </p>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-brand-orange text-white px-7 py-3.5 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all duration-300"
              >

                Explore Our Menu

                <i className="ri-arrow-right-line"></i>

              </Link>

            </div>

            <div
              className={`transition-all duration-1000 delay-200 ${
                story.visible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-16'
              }`}
            >

              <div className="relative group">

                <div className="overflow-hidden rounded-3xl shadow-2xl">

                  <img
                    src={storyImg}
                    alt="Story"
                    className="w-full h-[420px] md:h-[500px] object-cover group-hover:scale-110 transition-all duration-700"
                  />

                </div>

                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-5 shadow-xl animate-float">

                  <h3 className="font-serif text-4xl text-brand-orange font-bold">
                    12+
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Years Of Excellence
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section
        ref={stats.ref}
        className="py-20 bg-brand-dark"
      >

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-10 transition-all duration-1000 ${
              stats.visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-16'
            }`}
          >

            {[
              {
                value: '12+',
                label: 'Years of Excellence',
              },

              {
                value: '500+',
                label: 'Signature Dishes',
              },

              {
                value: '50K+',
                label: 'Happy Customers',
              },

              {
                value: '4.9★',
                label: 'Average Rating',
              },

            ].map((item, index) => (

              <div
                key={index}
                className="text-center hover:-translate-y-2 transition-all duration-300"
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >

                <h3 className="font-serif text-4xl md:text-5xl text-brand-orange font-bold mb-3">
                  {item.value}
                </h3>

                <p className="text-white/60 text-sm">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CHEFS */}

      <section className="py-20 md:py-24 bg-white">

        <div
          ref={chefs.ref}
          className="max-w-7xl mx-auto px-4 md:px-8"
        >

          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              chefs.visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-14'
            }`}
          >

            <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold block mb-4">
              Meet The Team
            </span>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark">

              The Minds Behind The

              <span className="text-brand-orange italic">
                {' '}Magic
              </span>

            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                name: 'Chef Marco Rossi',
                role: 'Executive Chef',
                image: chef1,
                desc: '20 years of Michelin-starred experience and culinary innovation.',
                featured: true,
              },

              {
                name: 'Chef Priya Nair',
                role: 'Head of Indian Cuisine',
                image: chef2,
                desc: 'Expert in modern Indian spices and traditional flavors.',
              },

              {
                name: 'Chef Luca Bianchi',
                role: 'Dessert Chef',
                image: chef3,
                desc: 'Transforms desserts into unforgettable edible art.',
              },

            ].map((chef, index) => (

              <div
                key={index}
                className={`transition-all duration-1000 ${
                  chefs.visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-16'
                }`}
                style={{
                  transitionDelay: `${index * 180}ms`,
                }}
              >

                <div
                  className={`group rounded-3xl overflow-hidden border hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 ${
                    chef.featured
                      ? 'border-brand-orange/30 bg-[#FFF8F3]'
                      : 'border-gray-100 bg-[#FAF7F2]'
                  }`}
                >

                  <div className="h-80 overflow-hidden">

                    <img
                      src={chef.image}
                      alt={chef.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                    />

                  </div>

                  <div className="p-7">

                    {chef.featured && (

                      <span className="inline-block px-4 py-1 bg-brand-orange text-white text-xs rounded-full mb-4 animate-pulse">
                        Executive Chef
                      </span>

                    )}

                    <h3 className="font-serif text-2xl font-bold text-brand-dark mb-2">
                      {chef.name}
                    </h3>

                    <p className="text-brand-orange text-sm mb-4">
                      {chef.role}
                    </p>

                    <p className="text-gray-500 leading-relaxed text-sm">
                      {chef.desc}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="py-20 md:py-24 bg-[#FAF7F2]">

        <div
          ref={why.ref}
          className="max-w-7xl mx-auto px-4 md:px-8"
        >

          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              why.visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-14'
            }`}
          >

            <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold block mb-4">
              Why Savoria
            </span>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark">

              The Savoria

              <span className="text-brand-orange italic">
                {' '}Difference
              </span>

            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {[
              {
                icon: 'ri-leaf-line',
                title: 'Farm Fresh Ingredients',
                desc: 'Locally sourced ingredients delivered fresh every single day.',
              },

              {
                icon: 'ri-shield-check-line',
                title: 'Hygiene & Safety',
                desc: 'Maintaining top-tier food safety and hygiene standards.',
              },

              {
                icon: 'ri-timer-flash-line',
                title: 'Fast Delivery',
                desc: 'Fresh meals delivered to your doorstep in under 45 minutes.',
              },

              {
                icon: 'ri-award-line',
                title: 'Award Winning Recipes',
                desc: 'Globally inspired dishes crafted by expert chefs.',
              },

              {
                icon: 'ri-recycle-line',
                title: 'Eco Friendly Packaging',
                desc: '100% recyclable and sustainable packaging materials.',
              },

              {
                icon: 'ri-customer-service-2-line',
                title: '24/7 Support',
                desc: 'Always available to assist and improve your experience.',
              },

            ].map((item, index) => (

              <div
                key={index}
                className={`bg-white rounded-3xl p-7 border border-gray-100 hover:-translate-y-3 hover:shadow-xl transition-all duration-700 ${
                  why.visible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-16'
                }`}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >

                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center mb-5 group">

                  <i className={`${item.icon} text-brand-orange text-2xl`}></i>

                </div>

                <h3 className="font-semibold text-brand-dark text-lg mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      <style>{`

        @keyframes slowZoom {

          from {
            transform: scale(1);
          }

          to {
            transform: scale(1.1);
          }

        }

        @keyframes float {

          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-10px);
          }

          100% {
            transform: translateY(0px);
          }

        }

        @keyframes fadeUp {

          from {
            opacity: 0;
            transform: translateY(40px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-fadeUp {
          animation: fadeUp 1s ease forwards;
        }

      `}</style>

    </main>
  );
}