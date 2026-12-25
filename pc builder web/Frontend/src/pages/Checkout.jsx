import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import {
  CreditCard,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

import { auth } from "../firebase/auth";

import toast from "react-hot-toast";

function Checkout() {

  const navigate = useNavigate();

  // ==========================================
  // CART CONTEXT
  // ==========================================

  const {
    cartItems,
    totalPrice,
    clearCart,
  } = useCart();

  // ==========================================
  // FORM STATE
  // ==========================================

  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
    });

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  // ==========================================
  // SCROLL TOP
  // ==========================================

  useEffect(() => {

    window.scrollTo(0, 0);

  }, []);

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  // ==========================================
  // PLACE ORDER
  // ==========================================

 const handlePlaceOrder =
  async (e) => {

    e.preventDefault();

    try {

      const user =
        auth.currentUser;

      if (!user) {

        return toast.error(
          "Please login first"
        );

      }

      // ==========================================
      // GET REAL USER NAME
      // ==========================================

      const realName =

        user.displayName ||

        formData.fullName ||

        "Unknown User";

      // ==========================================
      // SAVE ORDER
      // ==========================================

      await addDoc(
        collection(db, "orders"),

        {

          // USER INFO

          userId:
            user.uid,

          customerName:
            realName,

          email:
            user.email,

          // PRODUCTS

          items:
            cartItems,

          totalAmount:
            finalTotal,

          // SHIPPING

          shippingAddress: {

            address:
              formData.address,

            city:
              formData.city,

            state:
              formData.state,

            zipCode:
              formData.zipCode,

          },

          // PAYMENT

          paymentMethod:
            "Cash On Delivery",

          // STATUS

          orderStatus:
            "Pending",

          createdAt:
            serverTimestamp(),

        }
      );

      // SUCCESS

      setOrderPlaced(true);

      clearCart();

      toast.success(
        "Order Placed Successfully"
      );

      setTimeout(() => {

        navigate(
          "/user-dashboard"
        );

      }, 2500);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to place order"
      );

    }

  };


  // ==========================================
  // TAX + FINAL TOTAL
  // ==========================================

  const tax = totalPrice * 0.1;

  const finalTotal =
    totalPrice + tax;

  // ==========================================
  // EMPTY REDIRECT
  // ==========================================

  useEffect(() => {

    if (
      cartItems.length === 0 &&
      !orderPlaced
    ) {

      navigate("/cart");

    }

  }, [
    cartItems,
    navigate,
    orderPlaced,
  ]);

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

        {/* HEADER */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mb-12"
        >

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
          >

            <ArrowLeft className="w-4 h-4" />

            Back To Cart

          </Link>

          <h1 className="text-4xl md:text-6xl font-black mb-4">

            Secure{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              Checkout

            </span>

          </h1>

          <p className="text-gray-400 text-lg max-w-2xl">

            Complete your order securely and get your premium gaming gear delivered fast.

          </p>

        </motion.div>

        {/* SUCCESS */}

        {orderPlaced ? (

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="flex flex-col items-center justify-center text-center py-32"
          >

            <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-8">

              <CheckCircle2 className="w-12 h-12 text-green-400" />

            </div>

            <h2 className="text-4xl font-black mb-4">

              Order Placed Successfully

            </h2>

            <p className="text-gray-400 max-w-lg leading-8">

              Your order has been confirmed and is being processed. Redirecting to your dashboard...

            </p>

          </motion.div>

        ) : (

          <div className="grid lg:grid-cols-[1fr_380px] gap-8">

            {/* LEFT */}

            <motion.form
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              onSubmit={
                handlePlaceOrder
              }
              className="space-y-8"
            >

              {/* SHIPPING */}

              <div className="bg-[#0B1020] border border-cyan-500/20 rounded-3xl p-7">

                <div className="flex items-center gap-3 mb-7">

                  <Truck className="w-6 h-6 text-cyan-400" />

                  <h2 className="text-2xl font-black">

                    Shipping Details

                  </h2>

                </div>

                <div className="grid md:grid-cols-2 gap-5">

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    required
                    onChange={
                      handleChange
                    }
                    className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                </div>

                <textarea
                  name="address"
                  placeholder="Full Address"
                  required
                  rows="4"
                  onChange={
                    handleChange
                  }
                  className="w-full mt-5 bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition resize-none"
                />

              </div>

              {/* PAYMENT */}

              <div className="bg-[#0B1020] border border-cyan-500/20 rounded-3xl p-7">

                <div className="flex items-center gap-3 mb-7">

                  <CreditCard className="w-6 h-6 text-cyan-400" />

                  <h2 className="text-2xl font-black">

                    Payment Details

                  </h2>

                </div>

                <div className="space-y-5">

                  <input
                    type="text"
                    name="cardName"
                    placeholder="Card Holder Name"
                    required
                    onChange={
                      handleChange
                    }
                    className="w-full bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    required
                    maxLength="16"
                    onChange={
                      handleChange
                    }
                    className="w-full bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                  />

                  <div className="grid grid-cols-2 gap-5">

                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      required
                      onChange={
                        handleChange
                      }
                      className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                    />

                    <input
                      type="password"
                      name="cvv"
                      placeholder="CVV"
                      required
                      maxLength="4"
                      onChange={
                        handleChange
                      }
                      className="bg-[#151B31] border border-purple-500/20 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400 transition"
                    />

                  </div>

                </div>

              </div>

            </motion.form>

            {/* RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="h-fit sticky top-24"
            >

              <div className="bg-[#0B1020] border border-cyan-500/20 rounded-3xl p-7">

                <h2 className="text-3xl font-black mb-8">

                  Order Summary

                </h2>

                {/* PRODUCTS */}

                <div className="space-y-5 mb-8">

                  {cartItems.map(
                    (item) => (

                      <div
                        key={item.id}
                        className="flex items-center gap-4"
                      >

                        <img
                          src={
                            item.image
                          }
                          alt={
                            item.name
                          }
                          className="w-16 h-16 rounded-2xl object-cover"
                        />

                        <div className="flex-1">

                          <h3 className="font-semibold leading-6">

                            {
                              item.name
                            }

                          </h3>

                          <p className="text-sm text-gray-500">

                            Qty:{" "}
                            {
                              item.quantity
                            }

                          </p>

                        </div>

                        <span className="font-bold text-cyan-400">

                          $
                          {(
                            item.price *
                            item.quantity
                          ).toFixed(
                            2
                          )}

                        </span>

                      </div>

                    )
                  )}

                </div>

                {/* PRICE */}

                <div className="space-y-4 border-t border-white/10 pt-6 mb-8">

                  <div className="flex items-center justify-between text-gray-400">

                    <span>
                      Subtotal
                    </span>

                    <span>
                      $
                      {totalPrice.toFixed(
                        2
                      )}
                    </span>

                  </div>

                  <div className="flex items-center justify-between text-gray-400">

                    <span>
                      Shipping
                    </span>

                    <span className="text-green-400">

                      Free

                    </span>

                  </div>

                  <div className="flex items-center justify-between text-gray-400">

                    <span>Tax</span>

                    <span>
                      $
                      {tax.toFixed(
                        2
                      )}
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
                    {finalTotal.toFixed(
                      2
                    )}

                  </span>

                </div>

                {/* BUTTON */}

                <motion.button
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  type="submit"
                  onClick={
                    handlePlaceOrder
                  }
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/20 mb-6"
                >

                  <ShieldCheck className="w-5 h-5" />

                  Place Secure Order

                </motion.button>

                {/* SECURITY */}

                <div className="space-y-4">

                  <div className="flex items-center gap-3 text-sm text-gray-400">

                    <ShieldCheck className="w-4 h-4 text-cyan-400" />

                    SSL encrypted checkout

                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-400">

                    <Truck className="w-4 h-4 text-cyan-400" />

                    Fast delivery worldwide

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        )}

      </div>

    </div>

  );
}

export default Checkout;