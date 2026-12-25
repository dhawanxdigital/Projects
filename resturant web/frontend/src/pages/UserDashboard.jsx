import { useEffect, useMemo, useState } from 'react';

import { Link } from 'react-router-dom';

import jsPDF from 'jspdf';

import autoTable from 'jspdf-autotable';

import { useAuth } from '../context/AuthContext';

import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase";

export default function UserDashboard() {

  const { user } = useAuth();

  const [visible, setVisible] =
    useState(false);

  const [orders, setOrders] =
    useState([]);

  // ANIMATION

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  // LOAD ORDERS

  useEffect(() => {

    // LOCAL STORAGE FALLBACK

    const allOrders =
  JSON.parse(
    localStorage.getItem(
      "savoria-orders"
    )
  ) || [];

const localOrders =
  allOrders.filter(
    (order) =>
      order.userId === user?.uid
  );

    // TRY FIREBASE

    try {

      if (!user?.uid) {

        setOrders(localOrders);

        return;

      }

      const q = query(
        collection(db, "orders"),
        where(
          "userId",
          "==",
          user.uid
        )
      );

      const unsubscribe =
        onSnapshot(

          q,

          (snapshot) => {

            if (!snapshot.empty) {

              const firebaseOrders =
                snapshot.docs.map(
                  (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                  })
                );

              setOrders(
                firebaseOrders
              );

            } else {

              setOrders(localOrders);

            }

          },

          (error) => {

            console.log(
              "Orders Fetch Error:",
              error
            );

            setOrders(localOrders);

          }

        );

      return unsubscribe;

    } catch (error) {

      console.log(error);

      setOrders(localOrders);

    }

  }, [user]);

  // TOTAL SPENT

  const totalSpent = useMemo(() => {

    return orders.reduce(

      (acc, order) =>
        acc + Number(order.total || 0),

      0

    );

  }, [orders]);

  // INVOICE

  const generateInvoice = (
    order
  ) => {

    const doc = new jsPDF();

    doc.setFillColor(
      15,
      23,
      42
    );

    doc.rect(
      0,
      0,
      220,
      40,
      'F'
    );

    doc.setTextColor(
      255,
      255,
      255
    );

    doc.setFontSize(28);

    doc.text(
      'Savoria',
      14,
      20
    );

    doc.setFontSize(12);

    doc.text(
      'Premium Restaurant Invoice',
      14,
      30
    );

    doc.setTextColor(
      0,
      0,
      0
    );

    doc.setFontSize(11);

    doc.text(
      `Invoice ID: ${order.id}`,
      14,
      55
    );

    doc.text(
      `Customer Name: ${
        user?.name ||
        'Customer'
      }`,
      14,
      65
    );

    doc.text(
      `Customer Email: ${
        user?.email || ''
      }`,
      14,
      75
    );

    doc.text(
      `Status: ${
        order.status ||
        'Pending'
      }`,
      14,
      85
    );

    autoTable(doc, {

      startY: 100,

      head: [[
        'Item',
        'Quantity',
        'Price',
      ]],

      body:
        order.items?.map(
          (item) => [

            item.name,

            item.quantity ||
            item.qty,

            `$${item.price}`,

          ]
        ) || [],

      theme: 'striped',

      headStyles: {

        fillColor: [
          249,
          115,
          22,
        ],

      },

    });

    const finalY =
      doc.lastAutoTable.finalY + 20;

    doc.setFontSize(16);

    doc.setTextColor(
      249,
      115,
      22
    );

    doc.text(
      `Grand Total: $${Number(
        order.total || 0
      ).toFixed(2)}`,
      14,
      finalY
    );

    doc.save(
      `${order.id}-invoice.pdf`
    );

  };

  return (

  <main className="min-h-screen bg-gradient-to-br from-[#faf7f2] via-[#fffdf9] to-[#f3ede5] overflow-hidden relative">

    {/* BACKGROUND EFFECTS */}

    <div className="absolute top-0 left-0 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"></div>

    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100/30 rounded-full blur-3xl"></div>

    {/* HEADER */}

    <section className="pt-32 pb-14 relative z-10">

      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div
          className={`transition-all duration-1000 ${
            visible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >

          {/* HERO */}

          <div className="relative overflow-hidden rounded-[42px] bg-gradient-to-r from-[#111827] via-[#1f2937] to-[#111827] p-10 md:p-14 shadow-2xl border border-white/10">

            {/* GLOW */}

            <div className="absolute -top-20 -right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">

              {/* LEFT */}

              <div>

                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full text-sm text-orange-200 mb-6">

                  <i className="ri-vip-crown-2-line"></i>

                  Premium Dining Dashboard

                </div>

                <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-5">

                  Welcome Back,

                  <span className="block text-orange-400">

                    {user?.name || 'Customer'}

                  </span>

                </h1>

                <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">

                  Track your live orders, invoices, and premium dining experience with Savoria.

                </p>

              </div>

              {/* PROFILE */}

              <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 w-full max-w-sm shadow-2xl">

                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mx-auto mb-6 shadow-xl">

                  <i className="ri-user-3-line text-6xl text-white"></i>

                </div>

                <div className="text-center">

                  <h2 className="text-3xl font-bold text-white mb-2">

                    {user?.name || 'Customer'}

                  </h2>

                  <p className="text-gray-300 break-all mb-6">

                    {user?.email}

                  </p>

                  <div className="flex items-center justify-center gap-2 text-green-400 text-sm font-medium">

                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>

                    Active Account

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-3 gap-6 mt-10">

            {/* ORDERS */}

            <div className="bg-white/70 backdrop-blur-xl rounded-[32px] p-7 border border-white/40 shadow-xl hover:-translate-y-2 transition-all duration-500">

              <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mb-6">

                <i className="ri-shopping-bag-3-line text-3xl text-orange-500"></i>

              </div>

              <p className="text-gray-500 mb-2">
                Total Orders
              </p>

              <h3 className="text-5xl font-bold text-brand-dark">

                {orders.length}

              </h3>

            </div>

            {/* SPENT */}

            <div className="bg-white/70 backdrop-blur-xl rounded-[32px] p-7 border border-white/40 shadow-xl hover:-translate-y-2 transition-all duration-500">

              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-6">

                <i className="ri-money-dollar-circle-line text-3xl text-green-500"></i>

              </div>

              <p className="text-gray-500 mb-2">
                Total Spent
              </p>

              <h3 className="text-5xl font-bold text-brand-dark">

                ${totalSpent.toFixed(2)}

              </h3>

            </div>

            {/* ACTIVE */}

            <div className="bg-white/70 backdrop-blur-xl rounded-[32px] p-7 border border-white/40 shadow-xl hover:-translate-y-2 transition-all duration-500">

              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">

                <i className="ri-time-line text-3xl text-blue-500"></i>

              </div>

              <p className="text-gray-500 mb-2">
                Active Orders
              </p>

              <h3 className="text-5xl font-bold text-brand-dark">

                {
                  orders.filter(
                    (order) =>
                      order.status !== 'Delivered'
                  ).length
                }

              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>

    {/* ORDERS */}

    <section className="pb-24 relative z-10">

      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div className="space-y-8">

          {orders.length === 0 ? (

            <div className="bg-white/80 backdrop-blur-xl rounded-[36px] border border-white/40 shadow-xl p-16 text-center">

              <div className="w-28 h-28 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-8">

                <i className="ri-restaurant-2-line text-6xl text-orange-500"></i>

              </div>

              <h2 className="font-serif text-4xl font-bold text-brand-dark mb-4">

                No Orders Yet

              </h2>

              <p className="text-gray-500 mb-8 text-lg">

                Start your premium dining experience with Savoria.

              </p>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-10 py-4 rounded-full hover:scale-105 transition-all duration-300 shadow-xl"
              >

                Browse Menu

              </Link>

            </div>

          ) : (

            orders.map((order, index) => (

              <div
                key={order.id}
                className="bg-white/80 backdrop-blur-xl rounded-[36px] border border-white/40 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 p-8"
              >

                {/* TOP */}

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">

                  <div>

                    <div className="flex items-center gap-4 flex-wrap mb-4">

                      <h3 className="font-serif text-3xl font-bold text-brand-dark">

                        {order.id}

                      </h3>

                      <span
                        className={`px-5 py-2 rounded-full text-xs font-semibold border ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : order.status === "Preparing"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                            : "bg-red-100 text-red-600 border-red-200"
                        }`}
                      >

                        {order.status || 'Pending'}

                      </span>

                    </div>

                    <p className="text-gray-500">

                      Premium dining order details

                    </p>

                  </div>

                  {/* INVOICE */}

                  <button
                    onClick={() =>
                      generateInvoice(order)
                    }
                    className="bg-gradient-to-r from-[#111827] to-[#1f2937] text-white px-7 py-3 rounded-full hover:from-orange-500 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-orange-200"
                  >

                    Download Invoice

                  </button>

                </div>

                {/* ITEMS */}

                <div className="space-y-5 mb-8">

                  {order.items?.map((item, i) => (

                    <div
                      key={i}
                      className="flex items-center justify-between bg-[#faf7f2] rounded-[28px] p-5 hover:bg-orange-50 transition-all"
                    >

                      <div>

                        <h4 className="font-semibold text-xl text-brand-dark mb-1">

                          {item.name}

                        </h4>

                        <p className="text-gray-500">

                          Quantity: {

                            item.quantity ||
                            item.qty

                          }

                        </p>

                      </div>

                      <span className="text-2xl font-bold text-brand-dark">

                        ${item.price}

                      </span>

                    </div>

                  ))}

                </div>

                {/* BOTTOM */}

                <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                  <div>

                    <p className="text-gray-500 text-sm mb-2">

                      Payment Method

                    </p>

                    <h4 className="font-semibold text-xl text-brand-dark">

                      {order.paymentMethod}

                    </h4>

                  </div>

                  <div className="text-right">

                    <p className="text-gray-500 text-sm mb-2">

                      Total Amount

                    </p>

                    <h4 className="text-4xl font-bold text-brand-dark">

                      ${Number(
                        order.total || 0
                      ).toFixed(2)}

                    </h4>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </section>

  </main>

);

}