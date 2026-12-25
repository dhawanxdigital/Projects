import { useState, useMemo, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { products } from "../data/products";
import { Link } from "react-router-dom";


import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Heart,
  Star,
} from "lucide-react";


const categories = [
  "All",
  "GPU",
  "CPU",
  "Motherboard",
  "RAM",
  "Storage",
  "PSU",
  "Case",
  "Cooling",
];

const sortOptions = [
  {
    label: "Featured",
    value: "featured",
  },
  {
    label: "Price: Low to High",
    value: "price-asc",
  },
  {
    label: "Price: High to Low",
    value: "price-desc",
  },
  {
    label: "Highest Rated",
    value: "rating",
  },
  {
    label: "Newest",
    value: "newest",
  },
];


function Shop() {

  const [activeCategory, setActiveCategory] = useState("All");

  const [searchQuery, setSearchQuery] = useState("");

  const [sortBy, setSortBy] = useState("featured");

  const [showFilters, setShowFilters] = useState(false);

  const [showSort, setShowSort] = useState(false);

  const [priceRange, setPriceRange] = useState([0, 2500]);

  useEffect(() => {

    const closeMenus = () => {
      setShowSort(false);
    };

    window.addEventListener("click", closeMenus);

    return () => {
      window.removeEventListener("click", closeMenus);
    };

  }, []);

  const filteredProducts = useMemo(() => {

    let filtered =
      activeCategory === "All"
        ? products
        : products.filter(
            (item) => item.category === activeCategory
          );

    if (searchQuery) {

      filtered = filtered.filter((item) =>
        item.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );

    }

    filtered = filtered.filter(
      (item) =>
        item.price >= priceRange[0] &&
        item.price <= priceRange[1]
    );

    switch (sortBy) {

      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : -1));
        break;

      default:
        break;

    }

    return filtered;

  }, [
    activeCategory,
    searchQuery,
    sortBy,
    priceRange,
  ]);

  return (
    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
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
          className="text-center mb-14"
        >

          <h1 className="text-5xl md:text-6xl font-black mb-5">

            Component{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Store
            </span>

          </h1>

          <p className="text-gray-400 text-lg leading-8 max-w-2xl mx-auto">

            Browse our premium selection of PC components.
            Every part tested and verified for quality.

          </p>

        </motion.div>

        {/* SEARCH + CONTROLS */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="flex flex-col lg:flex-row gap-4 mb-8"
        >

          {/* SEARCH */}

          <div className="relative flex-1">

            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />

            <input
              type="text"
              placeholder="Search components, brands..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="w-full bg-[#111827] border border-purple-500/20 rounded-xl pl-14 pr-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
            />

            {searchQuery && (

              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-5 top-1/2 -translate-y-1/2"
              >

                <X className="w-5 h-5 text-gray-500 hover:text-white transition" />

              </button>

            )}

          </div>

          {/* SORT */}

          <div className="flex gap-4">

            <div className="relative">

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSort(!showSort);
                }}
                className="bg-[#111827] border border-purple-500/20 rounded-xl px-5 py-4 flex items-center gap-3 text-sm hover:border-cyan-400 transition"
              >

                Sort:{" "}

                {
                  sortOptions.find(
                    (item) => item.value === sortBy
                  )?.label
                }

                <ChevronDown
                  className={`w-4 h-4 transition ${
                    showSort ? "rotate-180" : ""
                  }`}
                />

              </button>

              <AnimatePresence>

                {showSort && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    className="absolute right-0 mt-3 w-60 bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden z-50"
                  >

                    {sortOptions.map((option) => (

                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setShowSort(false);
                        }}
                        className={`w-full text-left px-5 py-3 text-sm transition ${
                          sortBy === option.value
                            ? "bg-purple-600 text-white"
                            : "hover:bg-white/5 text-gray-400"
                        }`}
                      >

                        {option.label}

                      </button>

                    ))}

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

            <button
              onClick={() =>
                setShowFilters(!showFilters)
              }
              className={`px-5 py-4 rounded-xl border flex items-center gap-2 text-sm transition ${
                showFilters
                  ? "bg-purple-600 border-purple-600"
                  : "bg-[#111827] border-purple-500/20 hover:border-cyan-400"
              }`}
            >

              <SlidersHorizontal className="w-4 h-4" />

              Filters

            </button>

          </div>

        </motion.div>

        {/* CATEGORY TABS */}

        <div className="flex gap-3 overflow-x-auto scrollbar-hide mb-10">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600"
                  : "bg-[#111827] border border-purple-500/20 text-gray-400 hover:text-white"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* FILTERS */}

        <AnimatePresence>

          {showFilters && (

            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              className="overflow-hidden mb-10"
            >

              <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8">

                <div className="flex flex-col md:flex-row gap-10">

                  <div>

                    <h3 className="text-lg font-bold mb-5">
                      Price Range
                    </h3>

                    <div className="space-y-4 w-72">

                      <input
                        type="range"
                        min={0}
                        max={2500}
                        step={50}
                        value={priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([
                            Number(e.target.value),
                            priceRange[1],
                          ])
                        }
                        className="w-full accent-cyan-400"
                      />

                      <input
                        type="range"
                        min={0}
                        max={2500}
                        step={50}
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([
                            priceRange[0],
                            Number(e.target.value),
                          ])
                        }
                        className="w-full accent-cyan-400"
                      />

                      <div className="flex justify-between text-gray-400 text-sm">

                        <span>
                          ${priceRange[0]}
                        </span>

                        <span>
                          ${priceRange[1]}
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

        {/* PRODUCTS */}

        <p className="text-gray-500 text-sm mb-6">

          Showing {filteredProducts.length} products

        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredProducts.map((product, index) => (

            <motion.div
              key={product.id}
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.05,
              }}
              whileHover={{
                y: -10,
              }}
              className="group bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden"
            >

              {/* IMAGE */}

              <div className="relative overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                />

                {product.isNew && (

                  <div className="absolute top-4 left-4 bg-cyan-500/10 border border-cyan-400/20 px-3 py-1 rounded-full text-xs text-cyan-400">
                    NEW
                  </div>

                )}

                <div className="absolute top-4 right-4 bg-purple-600/20 border border-purple-500/20 px-3 py-1 rounded-full text-xs text-purple-300">

                  {product.discount}

                </div>

              </div>

              {/* CONTENT */}

              <div className="p-6">

                <p className="text-cyan-400 text-xs uppercase mb-3 font-semibold tracking-wider">

                  {product.category}

                </p>

                <h2 className="text-xl font-bold leading-8 mb-4 min-h-[64px]">

                  {product.name}

                </h2>

                {/* STARS */}

                <div className="flex items-center gap-1 mb-5">

                  {[...Array(5)].map((_, i) => (

                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < product.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-600"
                      }`}
                    />

                  ))}

                  <span className="text-gray-500 text-sm ml-2">
                    ({product.reviews})
                  </span>

                </div>

                {/* PRICE */}

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h3 className="text-3xl font-black">

                      ${product.price}

                    </h3>

                    <p className="text-gray-500 line-through text-sm mt-1">

                      ${product.oldPrice}

                    </p>

                  </div>

                  <button className="w-11 h-11 rounded-xl border border-purple-500/20 flex items-center justify-center hover:bg-purple-600 transition">

                    <Heart className="w-4 h-4" />

                  </button>

                </div>

                {/* BUTTON */}

                <Link to={`/product/${product.id}`}>

  <motion.button
    whileHover={{
      scale: 1.02,
    }}
    whileTap={{
      scale: 0.96,
    }}
    className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-90 transition py-3.5 rounded-xl text-sm font-semibold"
  >

    View Details

  </motion.button>

</Link>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Shop;