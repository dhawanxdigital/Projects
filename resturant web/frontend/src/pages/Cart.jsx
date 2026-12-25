import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Lottie from 'lottie-react';

import emptyCartAnimation from '../assets/empty.json';

import { useCart } from '../context/CartContext';

export default function Cart() {

  const navigate = useNavigate();

  const [visible, setVisible] = useState(false);

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  const handleCheckout = () => {

    navigate('/checkout');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

  };

  return (

    <main className="min-h-screen bg-[#FAF7F2] overflow-hidden">

      {/* HEADER */}

      <section className="pt-32 pb-10">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div
            className={`flex flex-col md:flex-row md:items-center md:justify-between gap-5 transition-all duration-1000 ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >

            <div>

              {/* BREADCRUMBS */}

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">

                <Link
                  to="/"
                  className="hover:text-brand-orange transition-all duration-300"
                >
                  Home
                </Link>

                <i className="ri-arrow-right-s-line"></i>

                <span className="text-brand-orange">
                  Cart
                </span>

              </div>

              <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark">
                Your Cart
              </h1>

              {totalItems > 0 && (

                <p className="text-gray-500 mt-3 text-sm">
                  {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
                </p>

              )}

            </div>

            {cartItems.length > 0 && (

              <button
                onClick={clearCart}
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-all duration-300 text-sm"
              >

                <i className="ri-delete-bin-line"></i>

                Clear All

              </button>

            )}

          </div>

        </div>

      </section>

      {/* EMPTY CART */}

      {cartItems.length === 0 ? (

        <section className="pb-24">

          <div className="max-w-xl mx-auto px-4 text-center animate-[fadeUp_0.8s_ease]">

            {/* LOTTIE */}

            <div className="w-44 h-44 md:w-56 md:h-56 mx-auto mb-2">

              <Lottie
                animationData={emptyCartAnimation}
                loop={true}
              />

            </div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-3">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mb-8 leading-relaxed">
              Looks like you haven’t added anything yet.
              Explore our delicious menu and order your favorite dishes.
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-8 py-3.5 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all duration-300"
            >

              Browse Menu

              <i className="ri-arrow-right-line"></i>

            </Link>

          </div>

        </section>

      ) : (

        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-3 gap-8">

            {/* CART ITEMS */}

            <div className="lg:col-span-2 space-y-5">

              {cartItems.map((item, index) => (

                <div
                  key={item.id}
                  className={`bg-white rounded-[30px] p-5 flex flex-col sm:flex-row gap-5 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 ${
                    visible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-14'
                  }`}
                  style={{
                    transitionDelay: `${index * 120}ms`,
                  }}
                >

                  {/* IMAGE */}

                  <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-all duration-700"
                    />

                  </div>

                  {/* CONTENT */}

                  <div className="flex-1">

                    <div className="flex items-start justify-between gap-4">

                      <div>

                        <h3 className="font-semibold text-xl md:text-2xl text-brand-dark mb-2">
                          {item.name}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-2 text-sm font-medium ${
                            item.category === 'Veg'
                              ? 'text-green-600'
                              : item.category === 'Drinks'
                              ? 'text-blue-600'
                              : 'text-red-600'
                          }`}
                        >

                          <span
                            className={`w-2 h-2 rounded-full ${
                              item.category === 'Veg'
                                ? 'bg-green-500'
                                : item.category === 'Drinks'
                                ? 'bg-blue-500'
                                : 'bg-red-500'
                            }`}
                          ></span>

                          {item.category}

                        </span>

                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-10 h-10 rounded-full bg-[#FAF7F2] hover:bg-red-100 text-gray-400 hover:text-red-500 transition-all duration-300 flex items-center justify-center"
                      >

                        <i className="ri-close-line text-lg"></i>

                      </button>

                    </div>

                    {/* BOTTOM */}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mt-6">

                      {/* QUANTITY */}

                      <div className="flex items-center gap-3 bg-[#FAF7F2] rounded-full w-fit px-2 py-2">

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                          className="w-9 h-9 rounded-full bg-white hover:bg-brand-orange hover:text-white transition-all duration-300 flex items-center justify-center"
                        >

                          <i className="ri-subtract-line"></i>

                        </button>

                        <span className="font-semibold text-brand-dark text-lg w-6 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                          className="w-9 h-9 rounded-full bg-white hover:bg-brand-orange hover:text-white transition-all duration-300 flex items-center justify-center"
                        >

                          <i className="ri-add-line"></i>

                        </button>

                      </div>

                      {/* PRICE */}

                      <h4 className="text-2xl md:text-3xl font-bold text-brand-dark">
                        ${(item.price * item.quantity).toFixed(2)}
                      </h4>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* SUMMARY */}

            <div
              className={`transition-all duration-1000 ${
                visible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-16'
              }`}
            >

              <div className="bg-white rounded-[30px] p-7 border border-gray-100 sticky top-28 shadow-sm">

                <h3 className="font-serif text-3xl font-bold text-brand-dark mb-7">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">

                  <div className="flex items-center justify-between text-sm">

                    <span className="text-gray-500">
                      Subtotal ({totalItems} items)
                    </span>

                    <span className="font-semibold text-brand-dark">
                      ${totalPrice.toFixed(2)}
                    </span>

                  </div>

                  <div className="flex items-center justify-between text-sm">

                    <span className="text-gray-500">
                      Delivery Fee
                    </span>

                    <span className="text-green-600 font-semibold">
                      Free
                    </span>

                  </div>

                  <div className="flex items-center justify-between text-sm">

                    <span className="text-gray-500">
                      Tax (8%)
                    </span>

                    <span className="font-semibold text-brand-dark">
                      ${(totalPrice * 0.08).toFixed(2)}
                    </span>

                  </div>

                </div>

                <div className="border-t border-gray-100 pt-5 mb-7">

                  <div className="flex items-center justify-between">

                    <span className="font-bold text-brand-dark text-lg">
                      Total
                    </span>

                    <span className="font-bold text-brand-dark text-3xl">
                      ${(totalPrice * 1.08).toFixed(2)}
                    </span>

                  </div>

                </div>

                {/* CHECKOUT BUTTON */}

                <button
                  onClick={handleCheckout}
                  className="w-full bg-brand-orange text-white py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                >

                  <i className="ri-secure-payment-line"></i>

                  Proceed to Checkout

                </button>

                {/* SECURITY */}

                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">

                  <i className="ri-lock-line"></i>

                  Secure Checkout

                </div>

              </div>

            </div>

          </div>

        </section>

      )}

      <style>{`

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

      `}</style>

    </main>

  );

}