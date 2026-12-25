import { useEffect, useMemo, useState } from 'react';

import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {

  const { user } = useAuth();

  const [visible, setVisible] = useState(false);

  const [orders, setOrders] = useState([]);

  const [messages, setMessages] = useState([]);

  // ANIMATION

  useEffect(() => {

    const timer = setTimeout(() => {

      setVisible(true);

    }, 100);

    return () => clearTimeout(timer);

  }, []);

  // FETCH ORDERS

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      (snapshot) => {

        const data = snapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        }));

        setOrders(data);

      }
    );

    return unsubscribe;

  }, []);

  // FETCH CONTACT MESSAGES

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "contactMessages"),
      (snapshot) => {

        const data = snapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        }));

        setMessages(data);

      }
    );

    return unsubscribe;

  }, []);

  // UPDATE STATUS

  const updateOrderStatus = async (
    id,
    status
  ) => {

    try {

      await updateDoc(
        doc(db, "orders", id),
        {
          status,
        }
      );

    } catch (error) {

      console.log(
        "Status Update Error:",
        error
      );

    }

  };

  // STATS

  const totalRevenue = useMemo(() => {

    return orders.reduce(
      (acc, order) =>
        acc + Number(order.total || 0),
      0
    );

  }, [orders]);

  const totalOrders = orders.length;

  const totalUsers = new Set(
    orders.map((order) => order.userId)
  ).size;

  // ADMIN PROTECTION

  if (user?.role !== "admin") {

    return (

      <main className="min-h-screen bg-black flex items-center justify-center text-white">

        <div className="text-center">

          <div className="w-28 h-28 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6">

            <i className="ri-lock-2-line text-6xl text-red-500"></i>

          </div>

          <h1 className="text-5xl font-bold mb-4">

            Access Denied

          </h1>

          <p className="text-gray-400 text-lg">

            Admin access only.

          </p>

        </div>

      </main>

    );

  }

  return (

    <main className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] overflow-hidden relative text-white">

      {/* GLOW */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* HEADER */}

      <section className="pt-32 pb-12 relative z-10">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div
            className={`transition-all duration-1000 ${
              visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >

            <div className="relative overflow-hidden rounded-[42px] bg-white/5 backdrop-blur-2xl border border-white/10 p-10 md:p-14 shadow-2xl">

              <div className="absolute -top-20 -right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

              <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">

                <div>

                  <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-5 py-2 rounded-full text-sm text-orange-300 mb-6">

                    <i className="ri-shield-star-line"></i>

                    Savoria Admin Control Center

                  </div>

                  <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-5">

                    Admin Dashboard

                  </h1>

                  <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">

                    Monitor orders, customers,
                    messages and realtime restaurant operations.

                  </p>

                </div>

                {/* ADMIN */}

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 w-full max-w-sm shadow-2xl">

                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mx-auto mb-6 shadow-xl">

                    <i className="ri-admin-line text-6xl text-white"></i>

                  </div>

                  <div className="text-center">

                    <h2 className="text-3xl font-bold mb-2">

                      Admin Access

                    </h2>

                    <p className="text-gray-400 break-all mb-6">

                      {user?.email}

                    </p>

                    <div className="flex items-center justify-center gap-2 text-green-400 text-sm font-medium">

                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>

                      Live System Active

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

              <div className="bg-white/5 backdrop-blur-xl rounded-[32px] p-7 border border-white/10 shadow-xl">

                <p className="text-gray-400 text-sm mb-2">
                  Total Orders
                </p>

                <h3 className="text-5xl font-bold">
                  {totalOrders}
                </h3>

              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-[32px] p-7 border border-white/10 shadow-xl">

                <p className="text-gray-400 text-sm mb-2">
                  Total Revenue
                </p>

                <h3 className="text-5xl font-bold">

                  ${totalRevenue.toFixed(2)}

                </h3>

              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-[32px] p-7 border border-white/10 shadow-xl">

                <p className="text-gray-400 text-sm mb-2">
                  Customers
                </p>

                <h3 className="text-5xl font-bold">

                  {totalUsers}

                </h3>

              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-[32px] p-7 border border-white/10 shadow-xl">

                <p className="text-gray-400 text-sm mb-2">
                  Messages
                </p>

                <h3 className="text-5xl font-bold">

                  {messages.length}

                </h3>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ORDERS */}

      <section className="pb-16 relative z-10">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="bg-white/5 backdrop-blur-2xl rounded-[36px] border border-white/10 shadow-2xl overflow-hidden">

            <div className="p-8 border-b border-white/10">

              <h2 className="text-3xl font-bold">

                Orders Management

              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1200px]">

                <thead className="bg-white/5 border-b border-white/10">

                  <tr>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Order ID
                    </th>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Customer
                    </th>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Date
                    </th>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Items
                    </th>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Amount
                    </th>

                    <th className="text-left px-8 py-6 text-gray-300">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {orders.map((order) => (

                    <tr
                      key={order.id}
                      className="border-b border-white/5 hover:bg-white/5 transition-all duration-500"
                    >

                      <td className="px-8 py-6 font-semibold text-orange-300">

                        {order.id}

                      </td>

                      <td className="px-8 py-6">

                        <div>

                          <h4 className="font-semibold mb-1">

                            {order.customerName}

                          </h4>

                          <p className="text-sm text-gray-400">

                            {order.email}

                          </p>

                        </div>

                      </td>

                      <td className="px-8 py-6 text-gray-400 text-sm">

                        {order.createdAt?.toDate
                          ? order.createdAt
                              .toDate()
                              .toLocaleDateString()
                          : "Loading..."}

                      </td>

                      <td className="px-8 py-6 font-medium">

                        {order.items?.length || 0}

                      </td>

                      <td className="px-8 py-6">

                        <span className="font-bold text-xl text-green-400">

                          ${Number(order.total || 0).toFixed(2)}

                        </span>

                      </td>

                      <td className="px-8 py-6">

                        <select
                          value={order.status || "Pending"}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value
                            )
                          }
                          className={`px-5 py-3 rounded-2xl text-sm font-semibold border-0 outline-none cursor-pointer ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : order.status === 'Preparing'
                              ? 'bg-yellow-100 text-yellow-700'
                              : order.status === 'On The Way'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >

                          <option value="Pending">
                            Pending
                          </option>

                          <option value="Preparing">
                            Preparing
                          </option>

                          <option value="On The Way">
                            On The Way
                          </option>

                          <option value="Delivered">
                            Delivered
                          </option>

                        </select>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT MESSAGES */}

      <section className="pb-24 relative z-10">

        <div className="max-w-7xl mx-auto px-4 md:px-8">

          <div className="mb-8">

            <h2 className="font-serif text-4xl font-bold mb-3">

              Customer Messages

            </h2>

            <p className="text-gray-400">

              Messages sent from contact page

            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-6">

            {messages.map((message) => (

              <div
                key={message.id}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-7 shadow-xl"
              >

                {/* TOP */}

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h3 className="text-2xl font-bold text-white mb-1">

                      {message.name}

                    </h3>

                    <p className="text-gray-400">

                      {message.email}

                    </p>

                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center">

                    <i className="ri-message-2-line text-2xl text-orange-400"></i>

                  </div>

                </div>

                {/* MESSAGE */}

                <div className="bg-white/5 rounded-2xl p-5 border border-white/5">

                  <p className="text-gray-300 leading-relaxed">

                    {message.message}

                  </p>

                </div>

                {/* DATE */}

                <div className="mt-5 text-sm text-gray-500">

                  {message.createdAt?.toDate
                    ? message.createdAt
                        .toDate()
                        .toLocaleString()
                    : "Just now"}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>

  );

}