import { useState, useMemo } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import {
  Cpu,
  Monitor,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Power,
  Box,
  Fan,
  Trash2,
  Zap,
  ShoppingCart,
  Sparkles,
  Gauge,
  ChevronDown,
  Check,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

// PRODUCT IMAGES

import component1 from "../assets/component1.jpg";
import component2 from "../assets/component2.jpg";
import component3 from "../assets/component3.jpg";
import component4 from "../assets/component4.jpg";
import component5 from "../assets/component5.jpg";
import component6 from "../assets/component6.jpg";
import component7 from "../assets/component7.jpg";

const allProducts = [
  {
    id: 1,
    category: "CPU",
    name: "Intel Core i9-14900K",
    image: component1,
    price: 589.99,
    wattage: 125,
    specs: {
      Socket: "LGA1700",
    },
  },
  {
    id: 2,
    category: "CPU",
    name: "AMD Ryzen 7 7800X3D",
    image: component2,
    price: 449.99,
    wattage: 120,
    specs: {
      Socket: "AM5",
    },
  },
  {
    id: 3,
    category: "GPU",
    name: "RTX 4090 OC Edition",
    image: component3,
    price: 1999.99,
    wattage: 450,
    specs: {},
  },
  {
    id: 4,
    category: "GPU",
    name: "RX 7900 XTX",
    image: component4,
    price: 999.99,
    wattage: 355,
    specs: {},
  },
  {
    id: 5,
    category: "Motherboard",
    name: "ASUS ROG Z790 HERO",
    image: component5,
    price: 599.99,
    wattage: 70,
    specs: {
      Socket: "LGA1700",
    },
  },
  {
    id: 6,
    category: "Motherboard",
    name: "MSI X670E ACE",
    image: component6,
    price: 499.99,
    wattage: 65,
    specs: {
      Socket: "AM5",
    },
  },
  {
    id: 7,
    category: "RAM",
    name: "Corsair Dominator 32GB DDR5",
    image: component7,
    price: 189.99,
    wattage: 20,
    specs: {},
  },
  {
    id: 8,
    category: "Storage",
    name: "Samsung 990 Pro 2TB",
    image: component1,
    price: 209.99,
    wattage: 10,
    specs: {},
  },
  {
    id: 9,
    category: "PSU",
    name: "Corsair RM1000x PSU",
    image: component2,
    price: 189.99,
    wattage: 0,
    specs: {},
  },
  {
    id: 10,
    category: "Case",
    name: "NZXT H9 Elite",
    image: component3,
    price: 239.99,
    wattage: 0,
    specs: {},
  },
  {
    id: 11,
    category: "Cooling",
    name: "NZXT Kraken Elite 360",
    image: component4,
    price: 219.99,
    wattage: 15,
    specs: {},
  },
];

const buildCategories = [
  {
    key: "CPU",
    label: "Processor",
    icon: Cpu,
    required: true,
  },
  {
    key: "GPU",
    label: "Graphics Card",
    icon: Monitor,
    required: true,
  },
  {
    key: "Motherboard",
    label: "Motherboard",
    icon: CircuitBoard,
    required: true,
  },
  {
    key: "RAM",
    label: "Memory (RAM)",
    icon: MemoryStick,
    required: true,
  },
  {
    key: "Storage",
    label: "Storage",
    icon: HardDrive,
    required: true,
  },
  {
    key: "PSU",
    label: "Power Supply",
    icon: Power,
    required: true,
  },
  {
    key: "Case",
    label: "PC Case",
    icon: Box,
    required: true,
  },
  {
    key: "Cooling",
    label: "Cooling",
    icon: Fan,
    required: false,
  },
];

const initialBuild = buildCategories.map(
  (item) => ({
    category: item.key,
    product: null,
  })
);

function Builder() {

  const { addToCart } =
    useCart();

  const [build, setBuild] =
    useState(initialBuild);

  const [expandedCategory,
    setExpandedCategory] =
    useState("CPU");

  const selectedComponents =
    useMemo(() => {

      return build.filter(
        (item) =>
          item.product !== null
      );

    }, [build]);

  const totalPrice =
    useMemo(() => {

      return selectedComponents.reduce(
        (sum, item) =>
          sum + item.product.price,
        0
      );

    }, [selectedComponents]);

  const totalWattage =
    useMemo(() => {

      return selectedComponents.reduce(
        (sum, item) =>
          sum +
          item.product.wattage,
        0
      );

    }, [selectedComponents]);

  const completeness =
    Math.round(
      (selectedComponents.length /
        buildCategories.filter(
          (item) =>
            item.required
        ).length) *
        100
    );

  const compatibilityIssues =
    useMemo(() => {

      const issues = [];

      const cpu = build.find(
        (item) =>
          item.category === "CPU"
      )?.product;

      const motherboard =
        build.find(
          (item) =>
            item.category ===
            "Motherboard"
        )?.product;

      if (
        cpu &&
        motherboard
      ) {

        if (
          cpu.specs.Socket !==
          motherboard.specs
            .Socket
        ) {

          issues.push(
            `CPU socket (${cpu.specs.Socket}) may not match motherboard socket (${motherboard.specs.Socket})`
          );

        }

      }

      return issues;

    }, [build]);

  const selectComponent = (
    category,
    product
  ) => {

    setBuild((prev) =>
      prev.map((item) =>
        item.category ===
        category
          ? {
              ...item,
              product,
            }
          : item
      )
    );

    setExpandedCategory(
      null
    );

  };

  const removeComponent = (
    category
  ) => {

    setBuild((prev) =>
      prev.map((item) =>
        item.category ===
        category
          ? {
              ...item,
              product: null,
            }
          : item
      )
    );

  };

  const resetBuild = () => {

    setBuild(initialBuild);

    setExpandedCategory(
      "CPU"
    );

  };

  // ==========================================
  // ADD BUILD TO CART
  // ==========================================

  const handleAddBuildToCart =
    () => {

      if (
        selectedComponents.length ===
        0
      )
        return;

      const buildProduct = {
        id: Date.now(),

        name:
          "Custom Gaming PC Build",

        image:
          selectedComponents[0]
            ?.product?.image,

        price: Number(
          totalPrice.toFixed(2)
        ),

        quantity: 1,

        specs:
          selectedComponents.map(
            (item) => ({
              category:
                item.category,

              name:
                item.product.name,
            })
          ),
      };

      addToCart(buildProduct);

    };
  return (
    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-28 pb-24">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-600/10 blur-[140px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mb-12"
        >

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition mb-8"
          >

            <ArrowLeft className="w-4 h-4" />

            Back to Home

          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

            <div>

              <h1 className="text-5xl md:text-6xl font-black mb-5">

                PC{" "}

                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Builder
                </span>

              </h1>

              <p className="text-gray-400 text-lg leading-8 max-w-xl">

                Build your dream PC step by step.
                Select components, check compatibility,
                and see real-time pricing.

              </p>

            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={resetBuild}
              className="bg-red-500/10 border border-red-500/20 text-red-400 px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-red-500/20 transition"
            >

              <Trash2 className="w-4 h-4" />

              Reset Build

            </motion.button>

          </div>

          {/* PROGRESS */}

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
            className="mt-8 bg-[#0B1020] border border-purple-500/20 rounded-2xl p-5"
          >

            <div className="flex items-center justify-between mb-4">

              <h3 className="text-gray-300 text-sm">
                Build Progress
              </h3>

              <span className="text-cyan-400 font-bold">
                {completeness}%
              </span>

            </div>

            <div className="w-full h-3 bg-[#111827] rounded-full overflow-hidden">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${completeness}%`,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="h-full bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full"
              />

            </div>

            <div className="flex flex-wrap gap-5 mt-4 text-sm text-gray-400">

              <div className="flex items-center gap-2">

                <Zap className="w-4 h-4 text-cyan-400" />

                {totalWattage}W estimated

              </div>

              <div className="flex items-center gap-2">

                <Gauge className="w-4 h-4 text-purple-400" />

                {selectedComponents.length} / 7 required

              </div>

              {compatibilityIssues.length > 0 && (

                <div className="flex items-center gap-2 text-yellow-400">

                  <AlertTriangle className="w-4 h-4" />

                  {compatibilityIssues.length} warning

                </div>

              )}

            </div>

          </motion.div>

        </motion.div>

        {/* CONTENT */}

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">

          {/* COMPONENTS */}

          <div className="space-y-5">

            {buildCategories.map((category, index) => {

              const buildItem = build.find(
                (item) =>
                  item.category === category.key
              );

              const selected = buildItem?.product;

              const isExpanded =
                expandedCategory === category.key;

              const availableProducts =
                allProducts.filter(
                  (item) =>
                    item.category === category.key
                );

              return (

                <motion.div
                  key={category.key}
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
                  className="bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden"
                >

                  {/* TOP */}

                  <button
                    onClick={() =>
                      setExpandedCategory(
                        isExpanded
                          ? null
                          : category.key
                      )
                    }
                    className="w-full p-5 flex items-center justify-between hover:bg-white/[0.02] transition"
                  >

                    <div className="flex items-center gap-4">

                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                          selected
                            ? "bg-gradient-to-r from-cyan-500 to-purple-600"
                            : "bg-[#111827] border border-purple-500/20"
                        }`}
                      >

                        <category.icon
                          className={`w-6 h-6 ${
                            selected
                              ? "text-white"
                              : "text-gray-400"
                          }`}
                        />

                      </div>

                      <div className="text-left">

                        <div className="flex items-center gap-2 mb-1">

                          <h2 className="font-bold">
                            {category.label}
                          </h2>

                          {category.required && (

                            <span className="bg-purple-500/10 text-purple-300 text-[10px] px-2 py-1 rounded-full">
                              Required
                            </span>

                          )}

                        </div>

                        {selected ? (

                          <p className="text-sm text-gray-300">
                            {selected.name}
                          </p>

                        ) : (

                          <p className="text-sm text-gray-500">
                            No component selected
                          </p>

                        )}

                      </div>

                    </div>

                    <div className="flex items-center gap-4">

                      {selected && (

                        <span className="text-cyan-400 font-bold">

                          $
                          {selected.price.toLocaleString()}

                        </span>

                      )}

                      {selected && (

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeComponent(
                              category.key
                            );
                          }}
                          className="text-gray-500 hover:text-red-400 transition"
                        >

                          <Trash2 className="w-4 h-4" />

                        </button>

                      )}

                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 transition ${
                          isExpanded
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                    </div>

                  </button>

                  {/* EXPANDED */}

                  <AnimatePresence>

                    {isExpanded && (

                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        className="overflow-hidden"
                      >

                        <div className="p-5 border-t border-purple-500/10 grid sm:grid-cols-2 gap-4">

                          {availableProducts.map(
                            (product) => (

                              <motion.button
                                key={product.id}
                                whileHover={{
                                  y: -4,
                                }}
                                whileTap={{
                                  scale: 0.98,
                                }}
                                onClick={() =>
                                  selectComponent(
                                    category.key,
                                    product
                                  )
                                }
                                className={`flex items-center gap-4 rounded-2xl p-4 border transition ${
                                  selected?.id ===
                                  product.id
                                    ? "border-cyan-400 bg-cyan-500/5"
                                    : "border-purple-500/10 bg-[#111827] hover:border-purple-500/30"
                                }`}
                              >

                                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">

                                  <img
                                    src={product.image}
                                    alt={
                                      product.name
                                    }
                                    className="w-full h-full object-cover"
                                  />

                                </div>

                                <div className="flex-1 text-left">

                                  <h3 className="font-semibold text-sm leading-6">

                                    {product.name}

                                  </h3>

                                  <div className="flex items-center gap-2 mt-2">

                                    <span className="text-cyan-400 font-bold">

                                      $
                                      {product.price}

                                    </span>

                                    {product.wattage >
                                      0 && (

                                      <span className="text-xs text-gray-500">

                                        {
                                          product.wattage
                                        }
                                        W

                                      </span>

                                    )}

                                  </div>

                                </div>

                                {selected?.id ===
                                  product.id && (

                                  <Check className="w-5 h-5 text-cyan-400" />

                                )}

                              </motion.button>

                            )
                          )}

                        </div>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </motion.div>

              );

            })}

          </div>

          {/* SUMMARY */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="h-fit sticky top-28 bg-[#0B1020] border border-purple-500/20 rounded-3xl p-6"
          >

            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">

              <Sparkles className="w-6 h-6 text-cyan-400" />

              Build Summary

            </h2>

            {selectedComponents.length === 0 ? (

              <div className="text-center py-12">

                <div className="w-20 h-20 rounded-2xl bg-[#111827] border border-purple-500/20 flex items-center justify-center mx-auto mb-5">

                  <Cpu className="w-10 h-10 text-gray-500" />

                </div>

                <p className="text-gray-500">
                  Select components to see your build summary
                </p>

              </div>

            ) : (

              <div className="space-y-4 mb-8">

                {selectedComponents.map((item) => (

                  <motion.div
                    key={item.category}
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    className="flex items-center gap-3 bg-[#111827] border border-purple-500/10 rounded-2xl p-3"
                  >

                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />

                    <div className="flex-1 min-w-0">

                      <p className="text-xs text-gray-500 mb-1">

                        {item.category}

                      </p>

                      <h3 className="text-sm font-medium truncate">

                        {item.product.name}

                      </h3>

                    </div>

                    <span className="text-cyan-400 font-bold text-sm">

                      $
                      {item.product.price.toLocaleString()}

                    </span>

                  </motion.div>

                ))}

              </div>

            )}

            {/* TOTAL */}

            <div className="border-t border-purple-500/10 pt-5 space-y-4">

              <div className="flex items-center justify-between text-gray-400">

                <span>Subtotal</span>

                <span className="text-white font-bold">

                  $
                  {totalPrice.toLocaleString()}

                </span>

              </div>

              <div className="flex items-center justify-between text-gray-400">

                <span>Estimated Wattage</span>

                <span className="text-cyan-400 font-semibold">

                  {totalWattage}W

                </span>

              </div>

              <div className="flex items-center justify-between text-gray-400">

                <span>Shipping</span>

                <span className="text-green-400 font-semibold">
                  Free
                </span>

              </div>

              <div className="border-t border-purple-500/10 pt-4 flex items-center justify-between">

                <span className="font-semibold text-lg">
                  Total
                </span>

                <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

                  $
                  {totalPrice.toLocaleString()}

                </span>

              </div>

            </div>

            {/* WARNINGS */}

            {compatibilityIssues.length > 0 && (

              <div className="mt-6 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-4">

                {compatibilityIssues.map(
                  (issue, index) => (

                    <div
                      key={index}
                      className="flex items-start gap-2 text-yellow-400 text-sm"
                    >

                      <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />

                      {issue}

                    </div>

                  )
                )}

              </div>

            )}

{/* ACTION BUTTONS */}

<div className="mt-8 space-y-4">

  {/* ADD BUILD TO CART */}

  <motion.button
    whileHover={{
      scale: 1.02,
      y: -2,
    }}
    whileTap={{
      scale: 0.98,
    }}
    disabled={
      selectedComponents.length === 0
    }
    onClick={handleAddBuildToCart}
    className={`group relative overflow-hidden w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-xl ${
      selectedComponents.length === 0
        ? "bg-gray-700/60 text-gray-400 cursor-not-allowed"
        : "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-500 hover:shadow-cyan-500/20"
    }`}
  >

    {/* SHINE EFFECT */}

    {selectedComponents.length > 0 && (

      <div className="absolute inset-0 translate-x-[-120%] group-hover:translate-x-[120%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition duration-1000" />

    )}

    {/* ICON */}

    <div className="relative z-10 w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">

      <ShoppingCart className="w-5 h-5 text-white" />

    </div>

    {/* TEXT */}

    <div className="relative z-10 flex flex-col items-start leading-none">

      <span className="text-sm md:text-base font-bold">

        {selectedComponents.length === 0
          ? "Select Components"
          : "Add Build To Cart"}

      </span>

      {selectedComponents.length > 0 && (

        <span className="text-[11px] text-white/70 mt-1">

          Add your custom PC build instantly

        </span>

      )}

    </div>

  </motion.button>

  {/* CLEAR BUILD */}

  <motion.button
    whileHover={{
      scale: 1.02,
    }}
    whileTap={{
      scale: 0.97,
    }}
    onClick={resetBuild}
    className="group w-full border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 hover:border-red-400/40 rounded-2xl py-4 px-5 flex items-center justify-center gap-4 transition-all duration-300"
  >

    {/* ICON */}

    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center group-hover:bg-red-500 transition-all duration-300">

      <Trash2 className="w-5 h-5 text-red-400 group-hover:text-white transition" />

    </div>

    {/* TEXT */}

    <div className="flex flex-col items-start leading-none">

      <span className="text-sm md:text-base font-semibold text-red-400 group-hover:text-white transition">

        Clear All Components

      </span>

      <span className="text-[11px] text-red-300/60 mt-1">

        Reset your complete PC configuration

      </span>

    </div>

  </motion.button>

</div>

          </motion.div>

        </div>

      </div>

    </div>
  );
}

export default Builder;