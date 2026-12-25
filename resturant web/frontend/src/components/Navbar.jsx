import { useEffect, useState } from 'react';

import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  const [mobileMenu, setMobileMenu] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();

  const { totalItems } = useCart();

  const {
    currentUser,
    logout,
  } = useAuth();

  /* CHECK HOME PAGE */

  const isHomePage = location.pathname === '/';

  /* NAVBAR SCROLL */

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 20) {

        setScrolled(true);

      } else {

        setScrolled(false);

      }

    };

    window.addEventListener(
      'scroll',
      handleScroll
    );

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      );

  }, []);

  /* CLOSE MOBILE MENU */

  useEffect(() => {

    setMobileMenu(false);

  }, [location.pathname]);

  /* LOGOUT */

  const handleLogout = () => {

    logout();

    navigate('/login');

  };

  /* NAV LINKS */

  const navLinks = [

    {
      name: 'Home',
      path: '/',
    },

    {
      name: 'Menu',
      path: '/menu',
    },

    {
      name: 'About',
      path: '/about',
    },

    {
      name: 'Contact',
      path: '/contact',
    },

  ];

  return (

    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-dark/90 backdrop-blur-xl shadow-2xl py-4 border-b border-white/10'
          : isHomePage
          ? 'bg-transparent py-5'
          : 'bg-brand-dark py-4 shadow-lg border-b border-white/10'
      }`}
    >

      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

        {/* LOGO */}

        <Link
          to="/"
          className="flex items-center gap-3 group"
        >

          <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">

            <i className="ri-restaurant-2-line text-white text-lg"></i>

          </div>

          <h1 className="text-white text-3xl font-bold font-serif tracking-wide">
            Savoria
          </h1>

        </Link>

        {/* DESKTOP NAV */}

        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (

            <Link
              key={link.name}
              to={link.path}
              className={`relative text-sm font-medium transition-all duration-300 hover:scale-105 ${
                location.pathname === link.path
                  ? 'text-brand-orange'
                  : 'text-white hover:text-brand-orange'
              }`}
            >

              {link.name}

              {location.pathname === link.path && (

                <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-brand-orange rounded-full animate-[navLine_0.4s_ease]"></span>

              )}

            </Link>

          ))}

        </nav>

        {/* RIGHT SIDE */}

        <div className="flex items-center gap-3">

          {/* DASHBOARD */}

          {currentUser && (

            <Link
              to="/dashboard"
              className="hidden lg:flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-white text-sm hover:bg-brand-orange hover:border-brand-orange transition-all duration-300"
            >

              <i className="ri-dashboard-line"></i>

              Dashboard

            </Link>

          )}

          {/* ADMIN */}

          {currentUser?.role === 'admin' && (

            <Link
              to="/admin"
              className="hidden lg:flex items-center gap-2 border border-orange-400/40 bg-orange-500/10 backdrop-blur-md px-5 py-2.5 rounded-full text-orange-300 text-sm hover:bg-brand-orange hover:text-white transition-all duration-300"
            >

              <i className="ri-shield-user-line"></i>

              Admin

            </Link>

          )}

          {/* USER */}

          {currentUser ? (

            <div className="hidden lg:flex items-center gap-3">

              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md">

                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white text-sm font-bold uppercase">

                  {currentUser.name?.charAt(0)}

                </div>

                <div className="leading-tight">

                  <p className="text-white text-xs font-semibold">
                    {currentUser.name}
                  </p>

                  <p className="text-white/60 text-[11px]">
                    Logged In
                  </p>

                </div>

              </div>

              {/* LOGOUT */}

              <button
                onClick={handleLogout}
                className="w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-red-500 hover:border-red-500 transition-all duration-300 flex items-center justify-center"
              >

                <i className="ri-logout-box-r-line text-lg"></i>

              </button>

            </div>

          ) : (

            <Link
              to="/login"
              className="hidden sm:flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-white text-sm hover:bg-brand-orange hover:border-brand-orange hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
            >

              <i className="ri-user-line"></i>

              Login

            </Link>

          )}

          {/* CART BUTTON */}

          <Link
            to="/cart"
            className="hidden sm:flex relative items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-white text-sm hover:bg-brand-orange hover:border-brand-orange hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
          >

            <i className="ri-shopping-cart-line text-base"></i>

            Cart

            {totalItems > 0 && (

              <span className="absolute -top-2 -right-2 min-w-[24px] h-6 px-1 rounded-full bg-brand-orange text-white text-[11px] font-bold flex items-center justify-center animate-pulse shadow-lg">

                {totalItems}

              </span>

            )}

          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className="md:hidden w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-orange hover:border-brand-orange transition-all duration-300"
          >

            <i
              className={`${
                mobileMenu
                  ? 'ri-close-line rotate-180'
                  : 'ri-menu-line'
              } text-xl transition-all duration-300`}
            ></i>

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-2xl border-t border-white/10 overflow-hidden transition-all duration-500 ${
          mobileMenu
            ? 'max-h-[900px] opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >

        <nav className="flex flex-col px-6 py-6">

          {/* MOBILE USER */}

          {currentUser ? (

            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-white/10">

              <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-lg uppercase">

                {currentUser.name?.charAt(0)}

              </div>

              <div>

                <h3 className="text-white font-semibold">
                  {currentUser.name}
                </h3>

                <p className="text-white/60 text-sm">
                  {currentUser.email}
                </p>

              </div>

            </div>

          ) : (

            <Link
              to="/login"
              className="mb-6 bg-white/10 border border-white/10 text-white py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-orange transition-all duration-300"
            >

              <i className="ri-user-line"></i>

              Login / Signup

            </Link>

          )}

          {/* NAVIGATION */}

          {navLinks.map((link, index) => (

            <Link
              key={link.name}
              to={link.path}
              className={`py-4 border-b border-white/10 text-sm font-medium transition-all duration-500 hover:text-brand-orange ${
                location.pathname === link.path
                  ? 'text-brand-orange'
                  : 'text-white'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >

              {link.name}

            </Link>

          ))}

          {/* USER DASHBOARD */}

          {currentUser && (

            <Link
              to="/dashboard"
              className="mt-6 bg-white/10 border border-white/10 text-white py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-orange transition-all duration-300"
            >

              <i className="ri-dashboard-line"></i>

              User Dashboard

            </Link>

          )}

          {/* ADMIN DASHBOARD */}

          {currentUser?.role === 'admin' && (

            <Link
              to="/admin"
              className="mt-4 bg-orange-500/10 border border-orange-500/30 text-orange-300 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-brand-orange hover:text-white transition-all duration-300"
            >

              <i className="ri-shield-user-line"></i>

              Admin Dashboard

            </Link>

          )}

          {/* MOBILE CART */}

          <Link
            to="/cart"
            className="mt-4 bg-brand-orange text-white py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative shadow-lg"
          >

            <i className="ri-shopping-cart-line"></i>

            Open Cart

            {totalItems > 0 && (

              <span className="absolute top-1/2 right-5 -translate-y-1/2 min-w-[24px] h-6 px-1 rounded-full bg-white text-brand-orange text-[11px] font-bold flex items-center justify-center">

                {totalItems}

              </span>

            )}

          </Link>

          {/* MOBILE LOGOUT */}

          {currentUser && (

            <button
              onClick={handleLogout}
              className="mt-4 border border-red-500/30 text-red-400 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all duration-300"
            >

              <i className="ri-logout-box-r-line"></i>

              Logout

            </button>

          )}

        </nav>

      </div>

      <style>{`

        @keyframes navLine {

          from {
            width: 0;
          }

          to {
            width: 100%;
          }

        }

      `}</style>

    </header>

  );

}