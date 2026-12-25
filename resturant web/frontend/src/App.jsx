import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Success from './pages/Success';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

import ProtectedRoute from './components/ProtectedRoute';

function App() {

  return (

    <div className="overflow-hidden bg-white min-h-screen flex flex-col">

      {/* NAVBAR */}

      <Navbar />

      {/* MAIN CONTENT */}

      <main className="flex-1">

        <Routes>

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

          {/* MENU */}

          <Route
            path="/menu"
            element={<Menu />}
          />

          {/* CONTACT */}

          <Route
            path="/contact"
            element={<Contact />}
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

          {/* SUCCESS PAGE */}

          <Route
            path="/success"
            element={
              <ProtectedRoute>

                <Success />

              </ProtectedRoute>
            }
          />

          {/* USER DASHBOARD */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>

                <UserDashboard />

              </ProtectedRoute>
            }
          />

          {/* ADMIN DASHBOARD */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute>

                <AdminDashboard />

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

        </Routes>

      </main>

      {/* FOOTER */}

      <Footer />

    </div>

  );

}

export default App;