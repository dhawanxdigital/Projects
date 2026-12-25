// src/pages/Cart.jsx

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

export default function Cart() {

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  return (

    <div className="
    min-h-screen
    bg-black
    text-white
    pt-32 pb-20
    ">

      <div className="
      max-w-7xl
      mx-auto
      px-4 md:px-6
      ">

        <div className="
        flex items-center justify-between
        mb-12
        ">

          <h1 className="
          text-4xl md:text-6xl
          font-black
          uppercase
          ">

            Shopping{" "}

            <span className="text-[#39FF14]">
              Cart
            </span>

          </h1>

          <Link
            to="/products"
            className="
            px-6 py-3
            rounded-2xl
            border border-[#39FF14]/30
            text-[#39FF14]
            font-bold
            "
          >

            Continue Shopping

          </Link>

        </div>

        {cartItems.length === 0 ? (

          <div className="
          text-center
          py-32
          bg-[#111111]
          border border-white/10
          rounded-3xl
          ">

            <i className="
            ri-shopping-cart-line
            text-7xl
            text-gray-600
            mb-6
            block
            " />

            <h2 className="
            text-3xl
            font-black
            mb-4
            ">

              Your Cart Is Empty

            </h2>

            <p className="
            text-gray-500
            mb-8
            ">

              Add products to continue shopping.

            </p>

            <Link
              to="/products"
              className="
              inline-flex
              px-8 py-4
              rounded-2xl
              bg-[#39FF14]
              text-black
              font-black
              uppercase
              "
            >

              Shop Now

            </Link>

          </div>

        ) : (

          <div className="
          grid lg:grid-cols-[1fr_380px]
          gap-10
          ">

            {/* LEFT */}

            <div className="space-y-6">

              {cartItems.map((item) => (

                <motion.div
                  key={item.id}
                  layout
                  className="
                  bg-[#111111]
                  border border-white/10
                  rounded-3xl
                  p-5
                  flex flex-col md:flex-row
                  gap-5
                  "
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                    w-full md:w-44
                    h-44
                    object-cover
                    rounded-2xl
                    "
                  />

                  <div className="flex-1">

                    <p className="
                    text-sm
                    uppercase
                    tracking-widest
                    text-gray-500
                    mb-2
                    ">

                      {item.category}

                    </p>

                    <h2 className="
                    text-2xl
                    font-black
                    mb-4
                    ">

                      {item.title}

                    </h2>

                    <p className="
                    text-[#39FF14]
                    text-3xl
                    font-black
                    mb-6
                    ">

                      ${item.price}

                    </p>

                    <div className="
                    flex flex-wrap
                    items-center gap-4
                    ">

                      {/* QUANTITY */}

                      <div className="
                      flex items-center
                      gap-3
                      bg-black
                      border border-white/10
                      rounded-2xl
                      px-4 py-2
                      ">

                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          className="
                          text-xl
                          font-bold
                          "
                        >

                          -

                        </button>

                        <span className="
                        text-lg
                        font-bold
                        ">

                          {item.quantity}

                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          className="
                          text-xl
                          font-bold
                          "
                        >

                          +

                        </button>

                      </div>

                      {/* REMOVE */}

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="
                        px-5 py-3
                        rounded-2xl
                        bg-red-500/10
                        border border-red-500/20
                        text-red-400
                        font-bold
                        "
                      >

                        Remove

                      </button>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

            {/* RIGHT */}

            <div className="
            h-fit
            sticky top-28
            bg-[#111111]
            border border-white/10
            rounded-3xl
            p-7
            ">

              <h2 className="
              text-3xl
              font-black
              uppercase
              mb-8
              ">

                Order Summary

              </h2>

              <div className="space-y-5 mb-8">

                {cartItems.map((item) => (

                  <div
                    key={item.id}
                    className="
                    flex items-center justify-between
                    text-sm
                    "
                  >

                    <span className="text-gray-400">

                      {item.title} x {item.quantity}

                    </span>

                    <span className="font-bold">

                      $
                      {(
                        item.price * item.quantity
                      ).toFixed(2)}

                    </span>

                  </div>

                ))}

              </div>

              <div className="
              border-t border-white/10
              pt-6
              flex items-center justify-between
              mb-8
              ">

                <span className="
                text-xl
                font-bold
                ">

                  Total

                </span>

                <span className="
                text-4xl
                font-black
                text-[#39FF14]
                ">

                  ${cartTotal.toFixed(2)}

                </span>

              </div>

              <button
                className="
                w-full
                py-4
                rounded-2xl
                bg-[#39FF14]
                text-black
                font-black
                uppercase
                shadow-[0_0_30px_rgba(57,255,20,0.35)]
                "
              >

                Proceed To Checkout

              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}