// src/App.jsx

import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebase/config";

// ======================================================
// GLOBAL COMPONENTS
// ======================================================

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";

import ProtectedRoute from "./components/ProtectedRoute";

// ======================================================
// CONTEXT
// ======================================================

import { CartProvider } from "./context/CartContext";

// ======================================================
// PAGES
// ======================================================

import Home from "./pages/Home";
import About from "./pages/About";
import Classes from "./pages/Classes";
import Pricing from "./pages/Pricing";
import Product from "./pages/Product";
import Contact from "./pages/Contact";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Cart from "./pages/Cart";

import UserDashboard from "./pages/user/UserDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

// ======================================================
// PAGE ANIMATION
// ======================================================

const pageAnimation = {

  initial: {
    opacity: 0,
    y: 30,
  },

  animate: {
    opacity: 1,
    y: 0,
  },

  exit: {
    opacity: 0,
    y: -30,
  },

};

// ======================================================
// PAGE WRAPPER
// ======================================================

const PageWrapper = ({
  children,
}) => {

  return (

    <motion.div
      variants={pageAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: 0.45,
      }}
      className="
      min-h-screen
      "
    >

      {children}

    </motion.div>

  );

};

// ======================================================
// SCROLL TO TOP
// ======================================================

const ScrollToTop = () => {

  const { pathname } =
    useLocation();

  useEffect(() => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }, [pathname]);

  return null;

};

// ======================================================
// ANIMATED ROUTES
// ======================================================

const AnimatedRoutes = ({
  user,
}) => {

  const location =
    useLocation();

  return (

    <>
      <AnimatePresence
        mode="wait"
      >

        <Routes
          location={location}
          key={
            location.pathname
          }
        >

          {/* ====================================================== */}
          {/* PUBLIC ROUTES */}
          {/* ====================================================== */}

          <Route
            path="/"
            element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            }
          />

          <Route
            path="/about"
            element={
              <PageWrapper>
                <About />
              </PageWrapper>
            }
          />

          <Route
            path="/classes"
            element={
              <PageWrapper>
                <Classes />
              </PageWrapper>
            }
          />

          <Route
            path="/pricing"
            element={
              <PageWrapper>
                <Pricing />
              </PageWrapper>
            }
          />

          <Route
            path="/products"
            element={
              <PageWrapper>
                <Product />
              </PageWrapper>
            }
          />

          <Route
            path="/cart"
            element={
              <PageWrapper>
                <Cart />
              </PageWrapper>
            }
          />

          <Route
            path="/contact"
            element={
              <PageWrapper>
                <Contact />
              </PageWrapper>
            }
          />

          {/* ====================================================== */}
          {/* AUTH */}
          {/* ====================================================== */}

          <Route
            path="/login"
            element={
              <PageWrapper>
                <Login />
              </PageWrapper>
            }
          />

          <Route
            path="/signup"
            element={
              <PageWrapper>
                <Signup />
              </PageWrapper>
            }
          />

          {/* ====================================================== */}
          {/* USER DASHBOARD */}
          {/* ====================================================== */}

          <Route
            path="/dashboard"
            element={

              <ProtectedRoute>

                <PageWrapper>

                  <UserDashboard
                    user={user}
                  />

                </PageWrapper>

              </ProtectedRoute>

            }
          />

          {/* ====================================================== */}
          {/* ADMIN DASHBOARD */}
          {/* ====================================================== */}

          <Route
            path="/admin"
            element={

              <ProtectedRoute
                adminOnly={true}
              >

                <PageWrapper>

                  <AdminDashboard
                    user={user}
                  />

                </PageWrapper>

              </ProtectedRoute>

            }
          />

          {/* ====================================================== */}
          {/* 404 PAGE */}
          {/* ====================================================== */}

          <Route
            path="*"
            element={

              <div className="
              min-h-screen
              flex flex-col
              items-center justify-center
              bg-black
              text-white
              px-4
              ">

                <h1 className="
                text-7xl
                md:text-9xl
                font-black
                text-[#39FF14]
                mb-4
                ">

                  404

                </h1>

                <p className="
                text-gray-400
                text-lg
                mb-8
                text-center
                ">

                  Page not found

                </p>

                <a
                  href="/"
                  className="
                  px-8 py-4
                  rounded-2xl
                  bg-[#39FF14]
                  text-black
                  font-black
                  uppercase
                  "
                >

                  Back Home

                </a>

              </div>

            }
          />

        </Routes>

      </AnimatePresence>

      {/* ====================================================== */}
      {/* GLOBAL COMPONENTS */}
      {/* ====================================================== */}

      <BackToTop />

      <Footer />

    </>

  );

};

// ======================================================
// APP
// ======================================================

function App() {

  const [loading, setLoading] =
    useState(true);

  const [checkingAuth, setCheckingAuth] =
    useState(true);

  const [user, setUser] =
    useState(null);

  // ======================================================
  // APP LOADER
  // ======================================================

  useEffect(() => {

    const timer =
      setTimeout(() => {

        setLoading(false);

      }, 1200);

    return () =>
      clearTimeout(timer);

  }, []);

  // ======================================================
  // FIREBASE AUTH
  // ======================================================

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (
          currentUser
        ) => {

          setUser(
            currentUser
          );

          setCheckingAuth(
            false
          );

        }
      );

    return () =>
      unsubscribe();

  }, []);

  // ======================================================
  // LOADER
  // ======================================================

  if (
    loading ||
    checkingAuth
  ) {

    return <Loader />;

  }

  // ======================================================
  // MAIN APP
  // ======================================================

  return (

    <CartProvider>

      {/* IMPORTANT:
      REMOVE BrowserRouter FROM HERE
      because it is already in index.js
      */}

      <ScrollToTop />

      <Navbar />

      <ScrollProgress />

      <AnimatedRoutes
        user={user}
      />

    </CartProvider>

  );

}

export default App;