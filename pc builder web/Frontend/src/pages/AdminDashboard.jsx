import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import toast, {
  Toaster,
} from "react-hot-toast";

import {
  Users,
  DollarSign,
  ShoppingCart,
  LayoutDashboard,
  Package,
  Menu,
  X,
  CheckCircle2,
  Clock3,
  Truck,
  Mail,
} from "lucide-react";

import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/firestore";

function AdminDashboard() {

  // ==========================================
  // SIDEBAR
  // ==========================================

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  // ==========================================
  // ACTIVE TAB
  // ==========================================

  const [activeTab, setActiveTab] =
    useState("dashboard");

  // ==========================================
  // STATES
  // ==========================================

  const [orders, setOrders] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [messages, setMessages] =
    useState([]);

  // ==========================================
  // FETCH USERS
  // ==========================================

  useEffect(() => {

    const unsubscribe =
      onSnapshot(
        collection(db, "users"),
        (snapshot) => {

          const fetchedUsers =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          setUsers(
            fetchedUsers
          );

        }
      );

    return () => unsubscribe();

  }, []);

  // ==========================================
  // FETCH ORDERS
  // ==========================================

  useEffect(() => {

    const unsubscribe =
      onSnapshot(
        collection(db, "orders"),
        (snapshot) => {

          const fetchedOrders =
            snapshot.docs.map(
              (doc) => {

                const data =
                  doc.data();

                let progress = 25;

                if (
                  data.orderStatus ===
                  "Shipped"
                ) {

                  progress = 75;

                }

                if (
                  data.orderStatus ===
                  "Delivered"
                ) {

                  progress = 100;

                }

                return {
                  id: doc.id,
                  ...data,
                  progress,
                };

              }
            );

          setOrders(
            fetchedOrders
          );

        }
      );

    return () => unsubscribe();

  }, []);

  // ==========================================
  // FETCH CONTACT MESSAGES
  // ==========================================

  useEffect(() => {

    const unsubscribe =
      onSnapshot(
        collection(
          db,
          "contactMessages"
        ),
        (snapshot) => {

          const fetchedMessages =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          setMessages(
            fetchedMessages
          );

        }
      );

    return () => unsubscribe();

  }, []);

  // ==========================================
  // UPDATE STATUS
  // ==========================================

  const updateStatus =
    async (
      id,
      newStatus
    ) => {

      try {

        await updateDoc(
          doc(
            db,
            "orders",
            id
          ),
          {
            orderStatus:
              newStatus,
          }
        );

        toast.success(
          "Order Status Updated"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed To Update"
        );

      }

    };

  // ==========================================
  // TOTAL REVENUE
  // ==========================================

  const totalRevenue =
    orders.reduce(
      (acc, item) =>
        acc +
        Number(
          item.totalAmount || 0
        ),
      0
    );

  // ==========================================
  // STATUS ICON
  // ==========================================

  const getStatusIcon = (
    status
  ) => {

    switch (status) {

      case "Delivered":
        return (
          <CheckCircle2 className="w-5 h-5 text-green-400" />
        );

      case "Shipped":
        return (
          <Truck className="w-5 h-5 text-cyan-400" />
        );

      default:
        return (
          <Clock3 className="w-5 h-5 text-yellow-400" />
        );

    }

  };

  return (

    <div className="min-h-screen bg-[#02030F] text-white relative overflow-hidden">

      <Toaster position="top-right" />

      {/* GRID */}

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />

      )}

      {/* SIDEBAR */}

      <aside
        className={`fixed top-[90px] left-0 h-[calc(100vh-90px)] w-[280px] bg-[#0B1020] border-r border-purple-500/10 p-6 z-50 transition-all duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        {/* CLOSE */}

        <button
          onClick={() =>
            setSidebarOpen(false)
          }
          className="lg:hidden absolute top-5 right-5"
        >

          <X className="w-5 h-5" />

        </button>

        {/* LOGO */}

        <div className="mb-14">

          <h1 className="text-3xl font-black">

            CYBER

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              RIG

            </span>

          </h1>

        </div>

        {/* LINKS */}

        <div className="space-y-4">

          {/* DASHBOARD */}

          <button
            onClick={() => {

              setActiveTab(
                "dashboard"
              );

              setSidebarOpen(false);

            }}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-medium transition ${
              activeTab ===
              "dashboard"

                ? "bg-gradient-to-r from-cyan-500 to-purple-600"

                : "hover:bg-white/5 text-gray-300"
            }`}
          >

            <LayoutDashboard className="w-5 h-5" />

            Dashboard

          </button>

          {/* ORDERS */}

          <button
            onClick={() => {

              setActiveTab(
                "orders"
              );

              setSidebarOpen(false);

            }}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-medium transition ${
              activeTab ===
              "orders"

                ? "bg-gradient-to-r from-cyan-500 to-purple-600"

                : "hover:bg-white/5 text-gray-300"
            }`}
          >

            <Package className="w-5 h-5" />

            Orders

          </button>

          {/* CONTACT */}

          <button
            onClick={() => {

              setActiveTab(
                "messages"
              );

              setSidebarOpen(false);

            }}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-medium transition ${
              activeTab ===
              "messages"

                ? "bg-gradient-to-r from-cyan-500 to-purple-600"

                : "hover:bg-white/5 text-gray-300"
            }`}
          >

            <Mail className="w-5 h-5" />

            Contact Messages

          </button>

        </div>

      </aside>

      {/* MAIN */}

      <div className="lg:ml-[280px] pt-[110px] pb-24 px-4 md:px-8 relative z-10">

        {/* MOBILE MENU */}

        <button
          onClick={() =>
            setSidebarOpen(true)
          }
          className="lg:hidden mb-6 w-12 h-12 rounded-xl bg-[#0B1020] border border-purple-500/20 flex items-center justify-center"
        >

          <Menu className="w-5 h-5" />

        </button>

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mb-14"
        >

          <h1 className="text-4xl md:text-6xl font-black mb-5">

            Admin{" "}

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              Dashboard

            </span>

          </h1>

        </motion.div>

        {/* DASHBOARD TAB */}

        {activeTab ===
          "dashboard" && (

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">

            {[
              {
                title:
                  "Total Users",
                value:
                  users.length,
                icon: Users,
              },

              {
                title:
                  "Revenue",
                value: `$${totalRevenue.toFixed(2)}`,
                icon: DollarSign,
              },

              {
                title:
                  "Orders",
                value:
                  orders.length,
                icon: ShoppingCart,
              },

              {
                title:
                  "Messages",
                value:
                  messages.length,
                icon: Mail,
              },
            ].map(
              (
                card,
                index
              ) => (

                <motion.div
                  key={index}
                  className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-6"
                >

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mb-5">

                    <card.icon className="w-7 h-7 text-white" />

                  </div>

                  <p className="text-gray-400 mb-3">

                    {card.title}

                  </p>

                  <h2 className="text-4xl font-black">

                    {card.value}

                  </h2>

                </motion.div>

              )
            )}

          </div>

        )}

        {/* ORDERS TAB */}

        {activeTab ===
          "orders" && (

          <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl overflow-hidden mb-12">

            <div className="p-6 border-b border-white/10">

              <h2 className="text-3xl font-black mb-2">

                Recent Orders

              </h2>

            </div>

            {orders.length === 0 ? (

              <div className="p-12 text-center">

                No Orders Found

              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full min-w-[900px]">

                  <thead>

                    <tr className="border-b border-white/10 text-left">

                      <th className="p-6">
                        Order ID
                      </th>

                      <th className="p-6">
                        Customer
                      </th>

                      <th className="p-6">
                        Amount
                      </th>

                      <th className="p-6">
                        Status
                      </th>

                      <th className="p-6">
                        Progress
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {orders.map(
                      (
                        order
                      ) => (

                        <motion.tr
                          key={
                            order.id
                          }
                          className="border-b border-white/5"
                        >

                          <td className="p-6 text-cyan-400">

                            {
                              order.id
                            }

                          </td>
{/* 
                          <td className="p-6">

                            {
                              order.customerName
                            }

                          </td> */}

                          <td className="p-6">

  <div>

    <h3 className="font-semibold text-white">

      {
        order.customerName ||

        order.name ||

        order.userName ||

        "Cyber User"
      }

    </h3>

    <p className="text-sm text-gray-500">

      {
        order.email ||

        "No Email"
      }

    </p>

  </div>

</td>

                          <td className="p-6">

                            $
                            {
                              order.totalAmount
                            }

                          </td>

                          <td className="p-6">

                            <div className="flex items-center gap-3 mb-3">

                              {getStatusIcon(
                                order.orderStatus
                              )}

                              {
                                order.orderStatus
                              }

                            </div>

                            <select
                              value={
                                order.orderStatus
                              }
                              onChange={(
                                e
                              ) =>
                                updateStatus(
                                  order.id,
                                  e
                                    .target
                                    .value
                                )
                              }
                              className="bg-[#151B31] border border-purple-500/20 rounded-xl px-4 py-2 outline-none"
                            >

                              <option>
                                Processing
                              </option>

                              <option>
                                Shipped
                              </option>

                              <option>
                                Delivered
                              </option>

                            </select>

                          </td>

                          <td className="p-6">

                            <div className="w-[180px]">

                              <div className="w-full h-3 rounded-full bg-[#151B31] overflow-hidden">

                                <motion.div
                                  animate={{
                                    width: `${order.progress}%`,
                                  }}
                                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
                                />

                              </div>

                            </div>

                          </td>

                        </motion.tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        )}

        {/* CONTACT TAB */}

        {activeTab ===
          "messages" && (

          <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8">

            <h2 className="text-3xl font-black mb-8">

              Contact Messages

            </h2>

            <div className="space-y-6">

              {messages.map(
                (msg) => (

                  <div
                    key={msg.id}
                    className="border border-purple-500/20 rounded-2xl p-6"
                  >

                    <div className="flex items-center justify-between mb-4">

                      <h3 className="text-xl font-bold">

                        {msg.name}

                      </h3>

                      <span className="text-cyan-400 text-sm">

                        {msg.email}

                      </span>

                    </div>

                    <p className="text-purple-300 mb-3">

                      {msg.subject}

                    </p>

                    <p className="text-gray-400 leading-7">

                      {msg.message}

                    </p>

                  </div>

                )
              )}

            </div>

          </div>

        )}

      </div>

    </div>

  );
}

export default AdminDashboard;