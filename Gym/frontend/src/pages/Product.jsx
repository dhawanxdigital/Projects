import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import ScrollProgress from "../components/ScrollProgress";
import BackToTop from "../components/BackToTop";

import { useCart } from "../context/CartContext";

// ================= IMAGES =================

import productsHero from "../assets/product-hero.jpg";

import wheyProtein from "../assets/product2.jpg";
import dumbbell from "../assets/product1.jpg";
import yogaMat from "../assets/product3.jpg";
import gymVest from "../assets/product4.jpg";
import resistanceBand from "../assets/product5.jpg";
import gloves from "../assets/product6.jpg";
import shaker from "../assets/product7.jpg";
import bcaa from "../assets/product8.jpg";
import smartBottle from "../assets/product9.jpg";

// ================= CATEGORIES =================

const categories = [
  "all",
  "supplements",
  "equipment",
  "accessories",
  "apparel",
];

// ================= PRODUCTS =================

const productsData = [
  {
    id: 1,
    image: wheyProtein,
    title: "Whey Protein Isolate",
    category: "supplements",
    price: 59.99,
    oldPrice: 74.99,
    rating: 5,
    reviews: 234,
    badge: "Best Seller",
    description:
      "Premium whey isolate for muscle recovery and lean growth.",
  },

  {
    id: 2,
    image: dumbbell,
    title: "Adjustable Dumbbell Set",
    category: "equipment",
    price: 349.99,
    oldPrice: 449.99,
    rating: 5,
    reviews: 189,
    badge: "Premium",
    description:
      "Heavy-duty adjustable dumbbells built for elite performance.",
  },

  {
    id: 3,
    image: yogaMat,
    title: "Premium Yoga Mat",
    category: "equipment",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    reviews: 298,
    badge: "Eco-Friendly",
    description:
      "High-density anti-slip yoga mat for comfort and stability.",
  },

  {
    id: 4,
    image: gymVest,
    title: "Performance Gym Vest",
    category: "apparel",
    price: 44.99,
    oldPrice: 59.99,
    rating: 4,
    reviews: 167,
    badge: "New",
    description:
      "Breathable premium gym vest designed for intense workouts.",
  },

  {
    id: 5,
    image: resistanceBand,
    title: "Resistance Band Kit",
    category: "equipment",
    price: 34.99,
    rating: 4,
    reviews: 412,
    badge: "Popular",
    description:
      "Complete resistance training band set for home workouts.",
  },

  {
    id: 6,
    image: gloves,
    title: "Pro Lifting Gloves",
    category: "accessories",
    price: 29.99,
    oldPrice: 39.99,
    rating: 4,
    reviews: 156,
    badge: "Sale",
    description:
      "Protect your hands with premium grip lifting gloves.",
  },

  {
    id: 7,
    image: shaker,
    title: "Electrolyte Shaker Bottle",
    category: "accessories",
    price: 24.99,
    rating: 5,
    reviews: 523,
    badge: "Popular",
    description:
      "Leak-proof shaker bottle for hydration and supplements.",
  },

  {
    id: 8,
    image: bcaa,
    title: "BCAA Recovery Drink",
    category: "supplements",
    price: 39.99,
    rating: 4,
    reviews: 345,
    badge: "Recovery",
    description:
      "Advanced BCAA formula for muscle recovery and endurance.",
  },

  {
    id: 9,
    image: smartBottle,
    title: "Fitness Smart Bottle",
    category: "accessories",
    price: 34.99,
    oldPrice: 44.99,
    rating: 4,
    reviews: 89,
    badge: "Smart Tech",
    description:
      "Track hydration levels with smart LED temperature display.",
  },
];

export default function Products() {

  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [sortBy, setSortBy] =
    useState("featured");

  const [toast, setToast] =
    useState("");

  // ================= CART CONTEXT =================

  const {
    addToCart,
    cartCount,
  } = useCart();

  // ================= EFFECT =================

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ================= TOAST =================

  const showToast = (message) => {

    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  // ================= ADD TO CART =================

  const handleAddToCart = (product) => {

    addToCart(product);

    showToast(
      `${product.title} added to cart`
    );
  };

  // ================= FILTER PRODUCTS =================

  const filteredProducts = useMemo(() => {

    let items = [...productsData];

    if (activeCategory !== "all") {

      items = items.filter(
        (item) =>
          item.category === activeCategory
      );
    }

    if (searchQuery) {

      items = items.filter((item) =>
        item.title
          .toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          )
      );
    }

    if (sortBy === "price-low") {

      items.sort(
        (a, b) => a.price - b.price
      );
    }

    if (sortBy === "price-high") {

      items.sort(
        (a, b) => b.price - a.price
      );
    }

    return items;

  }, [
    activeCategory,
    searchQuery,
    sortBy,
  ]);

  return (
    <div className="bg-black text-white overflow-hidden min-h-screen">

      <ScrollProgress />

      {/* ================================================= */}
      {/* TOAST */}
      {/* ================================================= */}

      <AnimatePresence>

        {toast && (

          <motion.div
            initial={{
              opacity: 0,
              x: 100,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: 100,
            }}
            className="
            fixed
            top-24 right-5
            z-[100]
            px-5 py-3
            rounded-2xl
            bg-[#39FF14]
            text-black
            font-bold
            shadow-[0_0_30px_rgba(57,255,20,0.4)]
            "
          >

            {toast}

          </motion.div>

        )}

      </AnimatePresence>

      <main>

        {/* ================================================= */}
        {/* HERO */}
        {/* ================================================= */}

        <section className="
        relative
        pt-32 pb-20
        md:pt-40 md:pb-28
        overflow-hidden
        ">

          <img
            src={productsHero}
            alt="Products Hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover
            "
          />

          <div className="absolute inset-0 bg-black/80" />

          <div className="
          absolute inset-0
          bg-gradient-to-b
          from-black/50
          via-black/70
          to-black
          " />

          <div className="
          relative z-10
          max-w-7xl
          mx-auto
          px-4 md:px-6
          text-center
          ">

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
              text-4xl md:text-6xl lg:text-7xl
              font-black
              uppercase
              mb-5
              "
            >

              Forged{" "}

              <span className="text-[#39FF14]">
                Gear
              </span>

            </motion.h1>

            <p className="
            text-gray-300
            text-base md:text-lg
            max-w-2xl
            mx-auto
            ">

              Premium supplements, gym equipment,
              and fitness apparel trusted by elite athletes.

            </p>

          </div>

        </section>

        {/* ================================================= */}
        {/* FILTERS */}
        {/* ================================================= */}

        <section className="pb-10">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            flex flex-col lg:flex-row
            gap-5
            items-center justify-between
            ">

              {/* CATEGORY */}

              <div className="
              flex flex-wrap
              gap-3
              ">

                {categories.map((category) => (

                  <button
                    key={category}
                    onClick={() =>
                      setActiveCategory(category)
                    }
                    className={`
                    px-5 py-2.5
                    rounded-full
                    uppercase
                    text-xs
                    font-bold
                    tracking-widest
                    transition-all duration-300
                    ${
                      activeCategory === category
                        ? "bg-[#39FF14] text-black"
                        : "bg-[#111111] text-gray-400 border border-white/10 hover:border-[#39FF14]/40"
                    }
                    `}
                  >

                    {category}

                  </button>

                ))}

              </div>

              {/* SEARCH + SORT + CART */}

              <div className="
              flex items-center
              gap-4
              w-full lg:w-auto
              ">

                {/* SEARCH */}

                <div className="relative flex-1">

                  <i className="
                  ri-search-line
                  absolute
                  left-4 top-1/2
                  -translate-y-1/2
                  text-gray-500
                  " />

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) =>
                      setSearchQuery(e.target.value)
                    }
                    className="
                    w-full lg:w-[260px]
                    bg-[#111111]
                    border border-white/10
                    rounded-2xl
                    pl-12 pr-4 py-3
                    text-white
                    outline-none
                    focus:border-[#39FF14]/40
                    "
                  />

                </div>

                {/* SORT */}

                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value)
                  }
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-2xl
                  px-5 py-3
                  outline-none
                  "
                >

                  <option value="featured">
                    Featured
                  </option>

                  <option value="price-low">
                    Price Low
                  </option>

                  <option value="price-high">
                    Price High
                  </option>

                </select>

                {/* CART */}

                <button
                  onClick={() =>
                    navigate("/cart")
                  }
                  className="
                  relative
                  w-12 h-12
                  rounded-2xl
                  bg-[#111111]
                  border border-white/10
                  flex items-center justify-center
                  hover:border-[#39FF14]/40
                  transition-all duration-300
                  "
                >

                  <i className="
                  ri-shopping-cart-2-line
                  text-xl
                  " />

                  {cartCount > 0 && (

                    <span className="
                    absolute
                    -top-2 -right-2
                    w-6 h-6
                    rounded-full
                    bg-[#39FF14]
                    text-black
                    text-xs
                    font-black
                    flex items-center justify-center
                    ">

                      {cartCount}

                    </span>

                  )}

                </button>

              </div>

            </div>

          </div>

        </section>

        {/* ================================================= */}
        {/* PRODUCTS */}
        {/* ================================================= */}

        <section className="pb-24">

          <div className="
          max-w-7xl
          mx-auto
          px-4 md:px-6
          ">

            <div className="
            grid sm:grid-cols-2 lg:grid-cols-4
            gap-7
            ">

              {filteredProducts.map((product, index) => (

                <motion.div
                  key={product.id}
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
                  transition={{
                    delay: index * 0.05,
                  }}
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  overflow-hidden
                  group
                  hover:border-[#39FF14]/30
                  transition-all duration-500
                  "
                >

                  {/* IMAGE */}

                  <div className="
                  relative
                  h-[280px]
                  overflow-hidden
                  ">

                    <img
                      src={product.image}
                      alt={product.title}
                      className="
                      w-full h-full
                      object-cover
                      group-hover:scale-110
                      transition-all duration-700
                      "
                    />

                    <div className="
                    absolute
                    top-4 left-4
                    px-3 py-1
                    rounded-full
                    bg-[#39FF14]
                    text-black
                    text-xs
                    font-black
                    uppercase
                    ">

                      {product.badge}

                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="p-5">

                    <p className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-gray-500
                    mb-2
                    ">

                      {product.category}

                    </p>

                    <h3 className="
                    text-xl
                    font-black
                    mb-2
                    ">

                      {product.title}

                    </h3>

                    <p className="
                    text-gray-400
                    text-sm
                    leading-relaxed
                    mb-4
                    ">

                      {product.description}

                    </p>

                    {/* RATING */}

                    <div className="
                    flex items-center
                    gap-1
                    mb-5
                    ">

                      {[...Array(5)].map((_, i) => (

                        <i
                          key={i}
                          className={`${
                            i < product.rating
                              ? "ri-star-fill text-yellow-400"
                              : "ri-star-line text-gray-600"
                          }`}
                        />

                      ))}

                      <span className="
                      text-xs
                      text-gray-500
                      ml-2
                      ">

                        ({product.reviews})

                      </span>

                    </div>

                    {/* PRICE + BUTTON */}

                    <div className="
                    flex items-center
                    justify-between
                    gap-4
                    ">

                      <div>

                        <p className="
                        text-2xl
                        font-black
                        text-[#39FF14]
                        ">

                          ${product.price}

                        </p>

                        {product.oldPrice && (

                          <p className="
                          text-sm
                          text-gray-500
                          line-through
                          ">

                            ${product.oldPrice}

                          </p>

                        )}

                      </div>

                      <button
                        onClick={() =>
                          handleAddToCart(product)
                        }
                        className="
                        px-5 py-3
                        rounded-2xl
                        bg-[#39FF14]
                        text-black
                        font-black
                        uppercase
                        text-sm
                        hover:scale-105
                        transition-all duration-300
                        shadow-[0_0_20px_rgba(57,255,20,0.3)]
                        "
                      >

                        Add

                      </button>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

      </main>

      <BackToTop />

    </div>
  );
}