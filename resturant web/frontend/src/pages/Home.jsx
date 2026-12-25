import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';

import heroBg from '../assets/hero-bg.jpg';
import ctaBg from '../assets/cta-bg.jpg';

import dish1 from '../assets/dish1.jpg';
import dish2 from '../assets/dish2.jpg';
import dish3 from '../assets/dish3.jpg';
import dish4 from '../assets/dish4.jpg';

import user1 from '../assets/user1.jpg';
import user2 from '../assets/user2.jpg';
import user3 from '../assets/user3.jpg';

export default function Home() {

  const [visible, setVisible] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  const dishes = [

    {
      id: 1,
      title: 'Truffle Mushroom Risotto',
      image: dish1,
      price: 24.99,
      tag: 'Chef’s Pick',
      category: 'Veg',
    },

    {
      id: 2,
      title: 'Grilled Salmon Fillet',
      image: dish2,
      price: 32.99,
      tag: 'Bestseller',
      category: 'Non-Veg',
    },

    {
      id: 3,
      title: 'Spiced Lamb Chops',
      image: dish3,
      price: 38.99,
      tag: 'New',
      category: 'Non-Veg',
    },

    {
      id: 4,
      title: 'Burrata Caprese',
      image: dish4,
      price: 18.99,
      tag: 'Veg',
      category: 'Veg',
    },

  ];

  const testimonials = [

    {
      name: 'Sophia Williams',
      role: 'Food Blogger',
      image: user1,
      review: 'Absolutely amazing experience and premium quality food.',
    },

    {
      name: 'James Carter',
      role: 'Restaurant Critic',
      image: user2,
      review: 'One of the best fine dining experiences ever.',
    },

    {
      name: 'Priya Sharma',
      role: 'Regular Customer',
      image: user3,
      review: 'Fast delivery and delicious food every single time.',
    },

  ];

  return (

    <main className="overflow-hidden">

      {/* HERO SECTION */}

      <section className="relative min-h-screen flex items-center overflow-hidden">

        <div className="absolute inset-0">

          <img
            src={heroBg}
            alt="Hero"
            className="w-full h-full object-cover scale-105 animate-[slowZoom_18s_linear_infinite_alternate]"
          />

          <div className="absolute inset-0 bg-black/70"></div>

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full pt-28 md:pt-24">

          <div className="max-w-2xl">

            {/* Badge */}

            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-6 transition-all duration-700 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >

              <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse"></span>

              <span className="text-white text-xs uppercase tracking-widest">
                Now Delivering
              </span>

            </div>

            {/* Heading */}

            <h1
              className={`font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >

              Delicious Food,

              <br />

              <span className="text-brand-orange italic">
                Delivered
              </span>

              <br />

              Fresh.

            </h1>

            {/* Description */}

            <p
              className={`text-white/75 text-base md:text-lg leading-relaxed max-w-xl mb-8 transition-all duration-700 delay-200 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >

              Experience the art of fine dining at home.
              Chef-crafted dishes made with the freshest
              ingredients delivered to your door.

            </p>

            {/* Buttons */}

            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >

              <Link
                to="/menu"
                className="px-7 py-3.5 bg-brand-orange text-white rounded-full font-semibold hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all"
              >
                Order Now
              </Link>

              <Link
                to="/menu"
                className="px-7 py-3.5 border border-white/40 text-white rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
              >
                View Menu
              </Link>

            </div>

            {/* Stats */}

            <div
              className={`grid grid-cols-2 sm:flex sm:flex-wrap gap-8 mt-14 pt-8 border-t border-white/20 transition-all duration-700 delay-500 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >

              {[
                {
                  value: '500+',
                  label: 'Dishes',
                },

                {
                  value: '50K+',
                  label: 'Happy Customers',
                },

                {
                  value: '4.9★',
                  label: 'Average Rating',
                },

                {
                  value: '45min',
                  label: 'Avg. Delivery',
                },

              ].map((item) => (

                <div
                  key={item.label}
                  className="hover:-translate-y-1 transition-all duration-300"
                >

                  <h3 className="text-white text-2xl md:text-3xl font-bold font-serif">
                    {item.value}
                  </h3>

                  <p className="text-white/60 text-sm mt-1">
                    {item.label}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">

          <span className="text-white/50 text-xs uppercase tracking-widest mb-2">
            Scroll
          </span>

          <i className="ri-arrow-down-line text-white/60 text-xl"></i>

        </div>

      </section>

      {/* FEATURED DISHES */}

      <section className="py-20 md:py-24 bg-[#FAF7F2]">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-14">

            <div>

              <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold">
                Our Specialities
              </span>

              <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark mt-3">

                Signature

                <span className="text-brand-orange italic">
                  {' '}Dishes
                </span>

              </h2>

            </div>

            <div className="bg-brand-dark text-white px-5 py-2 rounded-full text-xs uppercase tracking-widest w-fit">
              Chef’s Pick
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {dishes.map((dish, index) => (

              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >

                <div className="relative h-60 overflow-hidden">

                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs px-3 py-1 rounded-full">
                    {dish.tag}
                  </div>

                </div>

                <div className="p-5">

                  <h3 className="font-semibold text-lg text-brand-dark mb-3">
                    {dish.title}
                  </h3>

                  <div className="flex items-center justify-between">

                    <span className="font-bold text-brand-dark text-xl">
                      ${dish.price}
                    </span>

                    <button
                      onClick={() => addToCart({
                        id: dish.id,
                        name: dish.title,
                        image: dish.image,
                        price: dish.price,
                        category: dish.category,
                      })}
                      className="bg-brand-dark text-white px-4 py-2 rounded-full text-sm hover:bg-brand-orange hover:scale-105 active:scale-95 transition-all"
                    >

                      <i className="ri-shopping-cart-line mr-1"></i>

                      Add

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <div className="text-center mt-14">

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 border-2 border-brand-dark text-brand-dark px-8 py-3.5 rounded-full font-semibold hover:bg-brand-dark hover:text-white transition-all"
            >

              Explore Full Menu

              <i className="ri-arrow-right-line"></i>

            </Link>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}

      <section className="py-20 md:py-24 bg-white">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="text-center mb-16">

            <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold">
              Testimonials
            </span>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark mt-3">

              Loved By

              <span className="text-brand-orange italic">
                {' '}Food Lovers
              </span>

            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {testimonials.map((item, index) => (

              <div
                key={index}
                className={`rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                  index === 1
                    ? 'bg-brand-dark text-white shadow-xl'
                    : 'bg-[#F5F5F5]'
                }`}
              >

                <div className="flex gap-1 mb-5">

                  {Array(5).fill().map((_, i) => (

                    <i
                      key={i}
                      className="ri-star-fill text-yellow-400"
                    ></i>

                  ))}

                </div>

                <p className="leading-relaxed mb-8 text-sm md:text-base">
                  “{item.review}”
                </p>

                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>

                    <h4 className="font-semibold">
                      {item.name}
                    </h4>

                    <p className={`text-sm ${
                      index === 1
                        ? 'text-white/60'
                        : 'text-gray-500'
                    }`}>
                      {item.role}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="relative py-24 overflow-hidden">

        <div className="absolute inset-0">

          <img
            src={ctaBg}
            alt="CTA"
            className="w-full h-full object-cover scale-105"
          />

          <div className="absolute inset-0 bg-brand-dark/85"></div>

        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center px-4">

          <span className="text-brand-orange uppercase tracking-[4px] text-xs font-semibold block mb-4">
            Limited Time Offer
          </span>

          <h2 className="font-serif text-4xl md:text-6xl text-white font-bold mb-5 leading-tight">

            Get 20% Off
            <br className="hidden sm:block" />
            Your First Order

          </h2>

          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">

            Use code

            <span className="text-brand-orange font-semibold">
              {' '}SAVORIA20{' '}
            </span>

            at checkout and enjoy premium meals delivered straight to your home.

          </p>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all"
          >

            Order Now

            <i className="ri-arrow-right-line"></i>

          </Link>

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

      `}</style>

    </main>
  );

}