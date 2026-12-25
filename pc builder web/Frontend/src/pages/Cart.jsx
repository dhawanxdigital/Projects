import { useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
} from "lucide-react";

import { Link } from "react-router-dom";

import Lottie from "lottie-react";

import emptyCartAnimation from "../assets/empty.json";

import { useCart } from "../context/CartContext";

function Cart() {

  // ==========================================
  // CART CONTEXT
  // ==========================================

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart();

  // ==========================================
  // SCROLL TOP
  // ==========================================

  useEffect(() => {

    window.scrollTo(0, 0);

  }, []);

  return (

    <div className="relative min-h-screen bg-[#02030F] text-white overflow-hidden pt-24 pb-20">

      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:55px_55px]" />

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-600/10 blur-[120px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="text-center mb-14"
        >

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/20">

            <ShoppingCart className="w-8 h-8 text-white" />

          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-5 leading-tight">

            Your{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              Cart

            </span>

          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-7">

            Review your premium gaming products and complete your setup.

          </p>

        </motion.div>

        {/* EMPTY CART */}

        <AnimatePresence mode="wait">

          {cartItems.length === 0 ? (

            <motion.div
              key="empty-cart"
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className="flex flex-col items-center justify-center text-center py-8"
            >

              {/* LOTTIE */}

              <div className="w-[180px] md:w-[280px] -mb-3">

                <Lottie
                  animationData={emptyCartAnimation}
                  loop={true}
                />

              </div>

              <h2 className="text-3xl md:text-4xl font-black mb-4">

                Your Cart Is Empty

              </h2>

              <p className="text-gray-400 max-w-md leading-7 text-sm md:text-base mb-8">

                Looks like you haven’t added any gaming setups or PC components yet.

              </p>

              <Link to="/shop">

                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-purple-600 px-7 py-3.5 rounded-2xl font-semibold flex items-center gap-3 shadow-lg shadow-cyan-500/20"
                >

                  Continue Shopping

                  <ArrowRight className="w-5 h-5" />

                </motion.button>

              </Link>

            </motion.div>

          ) : (

            <motion.div
              key="cart-data"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="grid xl:grid-cols-[1fr_370px] gap-8"
            >

              {/* LEFT SIDE */}

              <div>

                {/* TOP BAR */}

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h2 className="text-3xl font-black mb-1">

                      Cart Items

                    </h2>

                    <p className="text-gray-400 text-sm">

                      {totalItems} products added

                    </p>

                  </div>

                  <Link
                    to="/shop"
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition"
                  >

                    Continue Shopping

                  </Link>

                </div>

                {/* ITEMS */}

                <div className="space-y-5">

                  {cartItems.map((item) => (

                    <motion.div
                      layout
                      key={item.id}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="bg-[#0B1020] border border-cyan-500/20 rounded-3xl overflow-hidden"
                    >

                      <div className="flex flex-col md:flex-row">

                        {/* IMAGE */}

                        <div className="relative w-full md:w-[230px] h-[210px] overflow-hidden">

                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover hover:scale-110 transition duration-700"
                          />

                          <div className="absolute top-4 left-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs backdrop-blur-md">

                            {item.category}

                          </div>

                        </div>

                        {/* CONTENT */}

                        <div className="flex-1 p-6">

                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                            <div>

                              <h2 className="text-2xl font-bold mb-3 leading-8">

                                {item.name}

                              </h2>

                              <p className="text-gray-400 text-sm leading-7 mb-5 max-w-xl">

                                Premium high performance gaming component designed for modern setups and ultimate performance.

                              </p>

                              <div className="flex items-center gap-3">

                                <span className="text-3xl font-black text-cyan-400">

                                  ${item.price}

                                </span>

                                <span className="text-gray-500 line-through">

                                  $
                                  {(
                                    item.price +
                                    100
                                  ).toFixed(2)}

                                </span>

                              </div>

                            </div>

                            {/* REMOVE */}

                            <button
                              onClick={() =>
                                removeFromCart(
                                  item.id
                                )
                              }
                              className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center hover:bg-red-500/20 transition"
                            >

                              <Trash2 className="w-5 h-5 text-red-400" />

                            </button>

                          </div>

                          {/* QUANTITY */}

                          <div className="mt-7 flex items-center justify-between gap-5 flex-wrap">

                            <div className="flex items-center bg-[#151B31] border border-purple-500/20 rounded-2xl overflow-hidden">

                              <button
                                onClick={() =>
                                  decreaseQuantity(
                                    item.id
                                  )
                                }
                                className="w-12 h-12 flex items-center justify-center hover:bg-white/5 transition"
                              >

                                <Minus className="w-4 h-4" />

                              </button>

                              <div className="w-14 text-center font-semibold text-lg">

                                {item.quantity}

                              </div>

                              <button
                                onClick={() =>
                                  increaseQuantity(
                                    item.id
                                  )
                                }
                                className="w-12 h-12 flex items-center justify-center hover:bg-white/5 transition"
                              >

                                <Plus className="w-4 h-4" />

                              </button>

                            </div>

                            {/* SUBTOTAL */}

                            <div className="text-right">

                              <p className="text-gray-500 text-sm mb-1">

                                Subtotal

                              </p>

                              <h3 className="text-2xl font-black">

                                $
                                {(
                                  item.price *
                                  item.quantity
                                ).toFixed(2)}

                              </h3>

                            </div>

                          </div>

                        </div>

                      </div>

                    </motion.div>

                  ))}

                </div>

              </div>

              {/* SUMMARY */}

              <div className="h-fit sticky top-24">

                <div className="bg-[#0B1020] border border-cyan-500/20 rounded-3xl p-7">

                  <h2 className="text-3xl font-black mb-8">

                    Order Summary

                  </h2>

                  {/* ITEMS */}

                  <div className="space-y-5 mb-7">

                    {cartItems.map((item) => (

                      <div
                        key={item.id}
                        className="flex items-center justify-between text-sm"
                      >

                        <div>

                          <p className="text-white font-medium">

                            {item.name}

                          </p>

                          <span className="text-gray-500">

                            Qty: {item.quantity}

                          </span>

                        </div>

                        <span className="text-gray-300 font-semibold">

                          $
                          {(
                            item.price *
                            item.quantity
                          ).toFixed(2)}

                        </span>

                      </div>

                    ))}

                  </div>

                  {/* PRICE DETAILS */}

                  <div className="space-y-4 border-t border-white/10 pt-6 mb-7">

                    <div className="flex items-center justify-between text-gray-400">

                      <span>Subtotal</span>

                      <span>
                        $
                        {totalPrice.toFixed(2)}
                      </span>

                    </div>

                    <div className="flex items-center justify-between text-gray-400">

                      <span>Shipping</span>

                      <span className="text-green-400">

                        Free

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-gray-400">

                      <span>Tax</span>

                      <span>
                        $
                        {(
                          totalPrice * 0.1
                        ).toFixed(2)}
                      </span>

                    </div>

                  </div>

                  {/* TOTAL */}

                  <div className="border-t border-white/10 pt-6 flex items-center justify-between mb-8">

                    <span className="text-xl font-semibold">

                      Total

                    </span>

                    <span className="text-4xl font-black text-cyan-400">

                      $
                      {(
                        totalPrice +
                        totalPrice * 0.1
                      ).toFixed(2)}

                    </span>

                  </div>

                  {/* CHECKOUT */}

                  <Link to="/checkout">

                    <motion.button
                      whileHover={{
                        scale: 1.02,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/20 mb-5"
                    >

                      <CreditCard className="w-5 h-5" />

                      Proceed To Checkout

                    </motion.button>

                  </Link>

                  {/* FEATURES */}

                  <div className="space-y-4">

                    <div className="flex items-center gap-3 text-sm text-gray-400">

                      <Truck className="w-4 h-4 text-cyan-400" />

                      Free worldwide shipping

                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-400">

                      <ShieldCheck className="w-4 h-4 text-cyan-400" />

                      Secure payment protection

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </div>

  );

}

export default Cart;