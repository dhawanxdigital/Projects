import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import jsPDF from "jspdf";

import toast, {
  Toaster,
} from "react-hot-toast";

import {
  Package,
  Download,
  Truck,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  ShoppingBag,
  CreditCard,
  Settings,
  Menu,
  X,
} from "lucide-react";

import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

import {
  useNavigate,
} from "react-router-dom";

import { db } from "../firebase/firestore";

import { auth } from "../firebase/auth";

function UserDashboard() {

  // ==========================================
  // NAVIGATION
  // ==========================================

  const navigate =
    useNavigate();

  // ==========================================
  // STATES
  // ==========================================

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [orders, setOrders] =
    useState([]);

  // ==========================================
  // FETCH USER ORDERS
  // ==========================================

  useEffect(() => {

    const user =
      auth.currentUser;

    if (!user) return;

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
  // DOWNLOAD INVOICE
  // ==========================================

  const downloadInvoice = (
    order
  ) => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "CYBERRIG INVOICE",
      20,
      25
    );

    doc.setFontSize(14);

    doc.text(
      `Order ID: ${order.id}`,
      20,
      45
    );

    doc.text(
      `Customer: ${order.customerName}`,
      20,
      55
    );

    doc.text(
      `Amount: $${order.totalAmount}`,
      20,
      65
    );

    doc.text(
      `Status: ${order.orderStatus}`,
      20,
      75
    );

    doc.text(
      `Email: ${order.email}`,
      20,
      85
    );

    doc.save(
      `${order.id}-invoice.pdf`
    );

    toast.success(
      "Invoice Downloaded Successfully"
    );

  };

  // ==========================================
  // STATUS ICONS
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

      {/* BACKGROUND */}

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

        <div className="mb-12">

          <h1 className="text-3xl font-black">

            CYBER

            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

              RIG

            </span>

          </h1>

        </div>

        {/* SIDEBAR LINKS */}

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

            <ShoppingBag className="w-5 h-5" />

            Orders

          </button>

          {/* CART */}

          <button
            onClick={() => {

              navigate("/cart");

              setSidebarOpen(false);

            }}
            className="w-full flex items-center gap-3 hover:bg-white/5 px-5 py-4 rounded-2xl text-gray-300 transition"
          >

            <CreditCard className="w-5 h-5" />

            Cart

          </button>

          {/* SHOP */}

          <button
            onClick={() => {

              navigate("/shop");

              setSidebarOpen(false);

            }}
            className="w-full flex items-center gap-3 hover:bg-white/5 px-5 py-4 rounded-2xl text-gray-300 transition"
          >

            <Settings className="w-5 h-5" />

            Shop

          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <div className="lg:ml-[280px] px-4 md:px-8 pt-[110px] pb-20 relative z-10">

        {/* MOBILE MENU */}

        <div className="pt-2">

          <button
            onClick={() =>
              setSidebarOpen(true)
            }
            className="lg:hidden mb-6 w-12 h-12 rounded-xl bg-[#0B1020] border border-purple-500/20 flex items-center justify-center"
          >

            <Menu className="w-5 h-5" />

          </button>

        </div>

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

          <div className="flex items-center gap-5 mb-6">

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">

              <Package className="w-8 h-8 text-white" />

            </div>

            <div>

              <h1 className="text-4xl md:text-5xl font-black">

                User Dashboard

              </h1>

              <p className="text-gray-400 mt-2">

                Track orders and manage invoices

              </p>

            </div>

          </div>

        </motion.div>

        {/* DASHBOARD TAB */}

        {activeTab ===
          "dashboard" && (

          <div className="grid md:grid-cols-3 gap-6 mb-12">

            <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8">

              <p className="text-gray-400 mb-3">

                Total Orders

              </p>

              <h2 className="text-5xl font-black text-cyan-400">

                {orders.length}

              </h2>

            </div>

            <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8">

              <p className="text-gray-400 mb-3">

                Delivered

              </p>

              <h2 className="text-5xl font-black text-green-400">

                {
                  orders.filter(
                    (
                      item
                    ) =>
                      item.orderStatus ===
                      "Delivered"
                  ).length
                }

              </h2>

            </div>

            <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-8">

              <p className="text-gray-400 mb-3">

                Pending

              </p>

              <h2 className="text-5xl font-black text-yellow-400">

                {
                  orders.filter(
                    (
                      item
                    ) =>
                      item.orderStatus !==
                      "Delivered"
                  ).length
                }

              </h2>

            </div>

          </div>

        )}

        {/* ORDERS TAB */}

        {activeTab ===
          "orders" && (

          <div>

            {orders.length ===
            0 ? (

              <div className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-12 text-center">

                <Package className="w-16 h-16 text-gray-600 mx-auto mb-5" />

                <h2 className="text-3xl font-black mb-4">

                  No Orders Yet

                </h2>

              </div>

            ) : (

              <div className="space-y-8">

                {orders.map(
                  (
                    order,
                    index
                  ) => (

                    <motion.div
                      key={
                        order.id
                      }
                      initial={{
                        opacity: 0,
                        y: 30,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay:
                          index *
                          0.1,
                      }}
                      className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-6 md:p-8"
                    >

                      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">

                        <div>

                          <div className="flex items-center gap-3 mb-4 flex-wrap">

                            <span className="text-cyan-400 text-sm font-semibold">

                              {
                                order.id
                              }

                            </span>

                            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-purple-300">

                              {
                                order.orderStatus
                              }

                            </span>

                          </div>

                          <h2 className="text-2xl font-black mb-3">

                            Gaming PC Order

                          </h2>

                          <p className="text-gray-400">

                            {
                              order.email
                            }

                          </p>

                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

                          <div>

                            <p className="text-gray-500 text-sm mb-1">

                              Total Amount

                            </p>

                            <h3 className="text-3xl font-black text-cyan-400">

                              $
                              {
                                order.totalAmount
                              }

                            </h3>

                          </div>

                          <motion.button
                            whileHover={{
                              scale: 1.04,
                            }}
                            whileTap={{
                              scale: 0.96,
                            }}
                            onClick={() =>
                              downloadInvoice(
                                order
                              )
                            }
                            className="group bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-4 rounded-2xl font-semibold flex items-center gap-3 shadow-lg shadow-cyan-500/20"
                          >

                            <Download className="w-5 h-5 group-hover:-translate-y-1 transition" />

                            Download Invoice

                          </motion.button>

                        </div>

                      </div>

                      {/* PROGRESS */}

                      <div className="mt-8">

                        <div className="flex items-center justify-between mb-4">

                          <div className="flex items-center gap-3 text-gray-300 font-medium">

                            {getStatusIcon(
                              order.orderStatus
                            )}

                            {
                              order.orderStatus
                            }

                          </div>

                          <span className="text-sm text-gray-400">

                            {
                              order.progress
                            }
                            %

                          </span>

                        </div>

                        <div className="w-full h-3 rounded-full bg-[#151B31] overflow-hidden">

                          <motion.div
                            initial={{
                              width: 0,
                            }}
                            animate={{
                              width: `${order.progress}%`,
                            }}
                            transition={{
                              duration: 1,
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
                          />

                        </div>

                      </div>

                    </motion.div>

                  )
                )}

              </div>

            )}

          </div>

        )}

      </div>

    </div>

  );
}

export default UserDashboard;