import { useEffect, useState } from 'react';

import {
  Link,
  useNavigate,
} from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

export default function Checkout() {

  const navigate = useNavigate();

  const {
    cartItems,
    clearCart,
    // totalItems,
    totalPrice,
  } = useCart();

  const {
    currentUser,
  } = useAuth();

  const [visible, setVisible] = useState(false);

  const [paymentMethod, 
  setPaymentMethod

  ] = useState('cod');

  const [placingOrder, setPlacingOrder] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    zip: '',
  });

  /* PAGE ANIMATION */

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  /* AUTO FILL USER */

  useEffect(() => {

    if (currentUser) {

      setFormData((prev) => ({
        ...prev,
        name: currentUser.name || '',
        email: currentUser.email || '',
      }));

    }

  }, [currentUser]);

  /* REDIRECT IF CART EMPTY */

  useEffect(() => {

    if (cartItems.length === 0) {

      navigate('/cart');

    }

  }, [cartItems, navigate]);

  /* HANDLE INPUT */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  /* TOTAL */

  const tax = totalPrice * 0.08;

  const grandTotal = totalPrice + tax;

  /* PLACE ORDER */

  const handlePlaceOrder = async (e) => {

    e.preventDefault();

    try {

      setPlacingOrder(true);

      // ORDER OBJECT

      const newOrder = {

        id: `SVR-${Date.now()}`,

        userId:
          currentUser?.uid || "guest",

        customerName:
          formData.name,

        email:
          formData.email,

        phone:
          formData.phone,

        address:
          formData.address,

        city:
          formData.city,

        zip:
          formData.zip,

        items: cartItems,

        total: grandTotal,

        paymentMethod,

        status: "Pending",

        createdAt:
          new Date().toISOString(),

      };

      // TRY FIREBASE

      try {

        await addDoc(

          collection(db, "orders"),

          {

            ...newOrder,

            createdAt:
              serverTimestamp(),

          }

        );

        console.log(
          "Order saved to Firebase"
        );

      } catch (firebaseError) {

        console.log(
          "Firebase Order Error:",
          firebaseError
        );

        // LOCAL STORAGE FALLBACK

        const existingOrders =
          JSON.parse(

            localStorage.getItem(
              "savoria-orders"
            )

          ) || [];

        localStorage.setItem(

          "savoria-orders",

          JSON.stringify([
            newOrder,
            ...existingOrders,
          ])

        );

        console.log(
          "Order saved locally"
        );

      }

      // CLEAR CART

      clearCart();

      // SUCCESS PAGE

      navigate("/success");

    } catch (error) {

      console.log(error);

      alert(
        "Failed to place order"
      );

    } finally {

      setPlacingOrder(false);

    }

  };

  return (

    <main className="min-h-screen bg-[#FAF7F2] overflow-hidden">

      {/* HEADER */}

      <section className="pt-32 pb-10">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div
            className={`transition-all duration-1000 ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >

            {/* BREADCRUMBS */}

            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 flex-wrap">

              <Link
                to="/"
                className="hover:text-brand-orange transition-all"
              >
                Home
              </Link>

              <i className="ri-arrow-right-s-line"></i>

              <Link
                to="/cart"
                className="hover:text-brand-orange transition-all"
              >
                Cart
              </Link>

              <i className="ri-arrow-right-s-line"></i>

              <span className="text-brand-orange">
                Checkout
              </span>

            </div>

            {/* TITLE */}

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

              <div>

                <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark">
                  Checkout
                </h1>

                <p className="text-gray-500 mt-3">
                  Complete your order details below
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="pb-24">

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-3 gap-8">

          {/* LEFT */}

          <div className="lg:col-span-2">

            <form
              onSubmit={handlePlaceOrder}
              className={`space-y-8 transition-all duration-1000 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-16'
              }`}
            >

              {/* DELIVERY DETAILS */}

              <div className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm">

                <div className="grid md:grid-cols-2 gap-5">

                  <div>

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    />

                  </div>

                  <div>

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    />

                  </div>

                  <div className="md:col-span-2">

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@gmail.com"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    />

                  </div>

                  <div className="md:col-span-2">

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      Full Address
                    </label>

                    <textarea
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      rows="4"
                      className="w-full p-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    ></textarea>

                  </div>

                  <div>

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    />

                  </div>

                  <div>

                    <label className="text-sm font-medium text-brand-dark mb-2 block">
                      ZIP Code
                    </label>

                    <input
                      type="text"
                      name="zip"
                      required
                      value={formData.zip}
                      onChange={handleChange}
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-[#FAF7F2]"
                    />

                  </div>

                </div>

              </div>

            </form>

          </div>

          {/* RIGHT */}

          <div>

            <div className="bg-white rounded-[32px] p-6 md:p-7 border border-gray-100 shadow-sm sticky top-28">

              {/* ITEMS */}

              <div className="space-y-4 mb-6">

                {cartItems.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-[#FAF7F2]"
                  >

                    <div className="flex-1">

                      <h3 className="font-semibold text-brand-dark text-sm">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Qty: {item.quantity}
                      </p>

                    </div>

                    <span className="font-semibold text-brand-dark text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                  </div>

                ))}

              </div>

              {/* TOTAL */}

              <div className="border-t border-gray-100 pt-5 mb-7">

                <div className="flex items-center justify-between">

                  <span className="font-bold text-brand-dark text-lg">
                    Total
                  </span>

                  <span className="font-bold text-brand-dark text-3xl">
                    ${grandTotal.toFixed(2)}
                  </span>

                </div>

              </div>

              {/* PAYMENT METHOD */}

<div className="mb-7">

  <h3 className="text-lg font-semibold text-brand-dark mb-4">

    Payment Method

  </h3>

  <div className="space-y-3">

    {/* COD */}

    <button
      type="button"
      onClick={() =>
        setPaymentMethod("Cash on Delivery")
      }
      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
        paymentMethod ===
        "Cash on Delivery"
          ? "border-brand-orange bg-orange-50"
          : "border-gray-200 bg-white"
      }`}
    >

      <div className="flex items-center gap-3">

        <i className="ri-money-rupee-circle-line text-2xl text-brand-orange"></i>

        <div className="text-left">

          <h4 className="font-semibold text-brand-dark">

            Cash on Delivery

          </h4>

          <p className="text-sm text-gray-500">

            Pay when order arrives

          </p>

        </div>

      </div>

      {paymentMethod ===
        "Cash on Delivery" && (
        <i className="ri-check-line text-green-500 text-xl"></i>
      )}

    </button>

    {/* ONLINE */}

    <button
      type="button"
      onClick={() =>
        setPaymentMethod("Online Payment")
      }
      className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
        paymentMethod ===
        "Online Payment"
          ? "border-brand-orange bg-orange-50"
          : "border-gray-200 bg-white"
      }`}
    >

      <div className="flex items-center gap-3">

        <i className="ri-bank-card-line text-2xl text-brand-orange"></i>

        <div className="text-left">

          <h4 className="font-semibold text-brand-dark">

            Online Payment

          </h4>

          <p className="text-sm text-gray-500">

            UPI / Card / Net Banking

          </p>

        </div>

      </div>

      {paymentMethod ===
        "Online Payment" && (
        <i className="ri-check-line text-green-500 text-xl"></i>
      )}

    </button>

  </div>

</div>

              {/* BUTTON */}

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className="w-full bg-brand-orange text-white py-4 rounded-full font-semibold hover:bg-orange-600 transition-all duration-300"
              >

                {placingOrder
                  ? 'Placing Order...'
                  : 'Place Order'}

              </button>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

} 