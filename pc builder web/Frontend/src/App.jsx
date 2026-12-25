import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import { Toaster } from "react-hot-toast";

// COMPONENTS

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// PAGES

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Showcase from "./pages/Showcase";
import Builder from "./pages/Builder";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";

// ==========================================
// ANIMATED ROUTES
// ==========================================

function AnimatedRoutes() {

  const location =
    useLocation();

  // ==========================================
  // DASHBOARD CHECK
  // ==========================================

  const isDashboardPage =

    location.pathname ===
      "/user-dashboard" ||

    location.pathname ===
      "/admin-dashboard";

  return (

    <>

      {/* NAVBAR */}

      <Navbar />

      {/* ROUTES */}

      <AnimatePresence mode="wait">

        <Routes
          location={location}
          key={location.pathname}
        >

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* ABOUT */}

          <Route
            path="/about"
            element={<About />}
          />

          {/* CONTACT */}

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* SHOP */}

          <Route
            path="/shop"
            element={<Shop />}
          />

          {/* PRODUCT DETAILS */}

          <Route
            path="/product/:id"
            element={
              <ProductDetails />
            }
          />

          {/* SHOWCASE */}

          <Route
            path="/showcase"
            element={<Showcase />}
          />

          {/* BUILDER */}

          <Route
            path="/builder"
            element={<Builder />}
          />

          {/* CART */}

          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* CHECKOUT */}

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          {/* LOGIN */}

          <Route
            path="/login"
            element={<Login />}
          />

          {/* SIGNUP */}

          <Route
            path="/signup"
            element={<Signup />}
          />

          {/* USER DASHBOARD */}

          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* ADMIN DASHBOARD */}

          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 */}

          <Route
            path="*"
            element={

              <div className="min-h-screen bg-[#02030F] flex flex-col items-center justify-center text-white px-4">

                <h1 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-6">

                  404

                </h1>

                <p className="text-gray-400 text-lg md:text-xl mb-8 text-center">

                  Oops! The page you are looking for does not exist.

                </p>

              </div>

            }
          />

        </Routes>

      </AnimatePresence>

      {/* FOOTER */}

      {!isDashboardPage && (

        <Footer />

      )}

    </>

  );

}

// ==========================================
// MAIN APP
// ==========================================

function App() {

  return (

    <BrowserRouter>

      {/* TOASTER */}

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background:
              "#0B1020",
            color: "#fff",
            border:
              "1px solid rgba(6,182,212,0.2)",
          },
        }}
      />

      {/* ROUTES */}

      <AnimatedRoutes />

    </BrowserRouter>

  );

}

export default App;