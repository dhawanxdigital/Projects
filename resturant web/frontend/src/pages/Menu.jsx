import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';

import menuHero from '../assets/menu-hero.jpg';

import dish1 from '../assets/dish1.jpg';
import dish2 from '../assets/dish2.jpg';
import dish3 from '../assets/dish3.jpg';
import dish4 from '../assets/dish4.jpg';
import dish5 from '../assets/dish5.jpg';
import dish6 from '../assets/dish6.jpg';
import dish7 from '../assets/dish7.jpg';
import dish8 from '../assets/dish8.jpg';
import dish9 from '../assets/dish9.jpg';
import dish10 from '../assets/dish10.jpg';
import dish11 from '../assets/dish11.jpg';
import dish12 from '../assets/dish12.jpg';

const categories = ['All', 'Veg', 'Non-Veg', 'Drinks'];

const dishes = [

  {
    id: 1,
    name: 'Truffle Mushroom Risotto',
    image: dish1,
    price: 24.99,
    category: 'Veg',
    badge: 'Chef’s Pick',
    rating: '4.9',
    reviews: 312,
    description: 'Creamy arborio rice with wild mushrooms.',
  },

  {
    id: 2,
    name: 'Grilled Salmon Fillet',
    image: dish2,
    price: 32.99,
    category: 'Non-Veg',
    badge: 'Bestseller',
    rating: '4.8',
    reviews: 278,
    description: 'Atlantic salmon with lemon butter sauce.',
  },

  {
    id: 3,
    name: 'Spiced Lamb Chops',
    image: dish3,
    price: 38.99,
    category: 'Non-Veg',
    badge: 'New',
    rating: '4.9',
    reviews: 195,
    description: 'Herb-marinated lamb chops with mint yogurt.',
  },

  {
    id: 4,
    name: 'Burrata Caprese',
    image: dish4,
    price: 18.99,
    category: 'Veg',
    badge: '',
    rating: '4.7',
    reviews: 421,
    description: 'Fresh burrata with heirloom tomatoes.',
  },

  {
    id: 5,
    name: 'Paneer Tikka Masala',
    image: dish5,
    price: 19.99,
    category: 'Veg',
    badge: '',
    rating: '4.8',
    reviews: 356,
    description: 'Chargrilled paneer in rich tomato cream sauce.',
  },

  {
    id: 6,
    name: 'Lobster Bisque',
    image: dish6,
    price: 28.99,
    category: 'Non-Veg',
    badge: 'Premium',
    rating: '4.9',
    reviews: 143,
    description: 'Velvety lobster soup with cognac cream.',
  },

  {
    id: 7,
    name: 'Avocado Toast Deluxe',
    image: dish7,
    price: 14.99,
    category: 'Veg',
    badge: '',
    rating: '4.6',
    reviews: 512,
    description: 'Sourdough toast with smashed avocado.',
  },

  {
    id: 8,
    name: 'Wagyu Beef Burger',
    image: dish8,
    price: 42.99,
    category: 'Non-Veg',
    badge: 'Premium',
    rating: '5',
    reviews: 89,
    description: 'A5 Wagyu beef with cheddar and onions.',
  },

  {
    id: 9,
    name: 'Mango Lassi',
    image: dish9,
    price: 7.99,
    category: 'Drinks',
    badge: '',
    rating: '4.8',
    reviews: 634,
    description: 'Fresh alphonso mango blended yogurt drink.',
  },

  {
    id: 10,
    name: 'Signature Mocktail',
    image: dish10,
    price: 9.99,
    category: 'Drinks',
    badge: '',
    rating: '4.7',
    reviews: 287,
    description: 'Passion fruit and mint sparkling drink.',
  },

  {
    id: 11,
    name: 'Cold Brew Coffee',
    image: dish11,
    price: 6.99,
    category: 'Drinks',
    badge: '',
    rating: '4.9',
    reviews: 445,
    description: 'Slow steeped single-origin cold brew.',
  },

  {
    id: 12,
    name: 'Chicken Tikka Skewers',
    image: dish12,
    price: 22.99,
    category: 'Non-Veg',
    badge: '',
    rating: '4.8',
    reviews: 398,
    description: 'Tandoor grilled chicken with smoky spices.',
  },

];

export default function Menu() {

  const [activeCategory, setActiveCategory] = useState('All');

  const [search, setSearch] = useState('');

  const [visible, setVisible] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  const filtered = useMemo(() => {

    return dishes.filter((dish) => {

      const matchCategory =
        activeCategory === 'All' ||
        dish.category === activeCategory;

      const matchSearch =
        dish.name.toLowerCase().includes(search.toLowerCase()) ||
        dish.description.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;

    });

  }, [activeCategory, search]);

  return (

    <main className="min-h-screen bg-[#FAF7F2] overflow-hidden">

      {/* HERO */}

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">

        <div className="absolute inset-0">

          <img
            src={menuHero}
            alt="Menu Hero"
            className="w-full h-full object-cover scale-105 animate-[slowZoom_16s_linear_infinite_alternate]"
          />

          <div className="absolute inset-0 bg-brand-dark/75"></div>

        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

          {/* Breadcrumbs */}

          <div
            className={`flex items-center gap-2 text-sm text-white/70 mb-6 transition-all duration-700 ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >

            <Link
              to="/"
              className="hover:text-brand-orange transition-all"
            >
              Home
            </Link>

            <i className="ri-arrow-right-s-line"></i>

            <span className="text-brand-orange">
              Menu
            </span>

          </div>

          <div
            className={`transition-all duration-1000 ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-14'
            }`}
          >

            <span className="text-brand-orange uppercase tracking-widest text-xs font-semibold block mb-4">
              Explore
            </span>

            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-5">

              Our Full

              <span className="text-brand-orange italic">
                {' '}Menu
              </span>

            </h1>

            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              From light bites to indulgent mains —
              every dish is crafted with care using
              the freshest seasonal ingredients.
            </p>

          </div>

        </div>

      </section>

      {/* FILTERS */}

      <section className="sticky top-16 z-40 bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-gray-200 shadow-sm">

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row md:items-center gap-5">

          <div className="flex flex-wrap items-center gap-3">

            {categories.map((category, index) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  activeCategory === category
                    ? 'bg-brand-dark text-white shadow-lg'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-orange hover:text-brand-orange'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >

                {category === 'Veg' && (
                  <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                )}

                {category === 'Non-Veg' && (
                  <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                )}

                {category === 'Drinks' && (
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                )}

                {category}

              </button>

            ))}

          </div>

          <div className="relative md:ml-auto w-full md:w-72">

            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>

            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-5 py-3 rounded-full border border-gray-200 bg-white focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 text-sm transition-all"
            />

          </div>

        </div>

      </section>

      {/* MENU GRID */}

      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14">

        <p
          className={`text-gray-500 text-sm mb-8 transition-all duration-700 ${
            visible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >

          Showing

          <span className="font-semibold text-brand-dark">
            {' '}{filtered.length}{' '}
          </span>

          dishes

        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filtered.map((dish, index) => (

            <div
              key={dish.id}
              className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-700 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-16'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >

              <div className="relative h-64 overflow-hidden">

                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />

                <div className="absolute top-4 left-4 flex gap-2 flex-wrap">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md ${
                      dish.category === 'Veg'
                        ? 'bg-green-500'
                        : dish.category === 'Drinks'
                        ? 'bg-blue-500'
                        : 'bg-red-500'
                    }`}
                  >
                    {dish.category}
                  </span>

                  {dish.badge && (

                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-orange text-white shadow-md animate-pulse">

                      {dish.badge}

                    </span>

                  )}

                </div>

              </div>

              <div className="p-5">

                <h3 className="font-semibold text-xl text-brand-dark mb-2">
                  {dish.name}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-4 min-h-[40px]">
                  {dish.description}
                </p>

                <div className="flex items-center gap-2 mb-5">

                  <div className="flex items-center gap-1">

                    <i className="ri-star-fill text-yellow-400"></i>

                    <span className="text-sm text-gray-600">
                      {dish.rating}
                    </span>

                  </div>

                  <span className="text-gray-300">•</span>

                  <span className="text-sm text-gray-500">
                    {dish.reviews} Reviews
                  </span>

                </div>

                <div className="flex items-center justify-between gap-3">

                  <h4 className="text-2xl font-bold text-brand-dark">
                    ${dish.price}
                  </h4>

                  <button
                    onClick={() => addToCart({
                      id: dish.id,
                      name: dish.name,
                      image: dish.image,
                      price: dish.price,
                      category: dish.category,
                    })}
                    className="bg-brand-dark text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brand-orange hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
                  >

                    <i className="ri-shopping-cart-line mr-2"></i>

                    Add to Cart

                  </button>

                </div>

              </div>

            </div>

          ))}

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