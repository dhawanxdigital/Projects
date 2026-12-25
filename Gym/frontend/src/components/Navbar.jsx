import {
  useState,
  useEffect,
} from "react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  RiMenu3Line,
  RiCloseLine,
  RiShoppingCart2Line,
  RiDashboardFill,
  RiUser3Line,
  RiLogoutBoxRLine,
} from "react-icons/ri";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../firebase/config";

import {
  logoutUser,
} from "../services/auth";

import { getUser } from "../services/firestore";

import { useCart } from "../context/CartContext";

// ======================================================
// NAV LINKS
// ======================================================

const navLinks = [
  {
    name: "Home",
    path: "/",
  },

  {
    name: "About",
    path: "/about",
  },

  {
    name: "Classes",
    path: "/classes",
  },

  {
    name: "Products",
    path: "/products",
  },

  {
    name: "Pricing",
    path: "/pricing",
  },

  {
    name: "Contact",
    path: "/contact",
  },
];

// ======================================================
// NAVBAR
// ======================================================

const Navbar = () => {

  const location =
    useLocation();

  const navigate =
    useNavigate();

  // ======================================================
  // STATES
  // ======================================================

  const [scrolled, setScrolled] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [user, setUser] =
    useState(null);

  const [userData, setUserData] =
    useState(null);

  // ======================================================
  // CART
  // ======================================================

  const {
    cartCount,
  } = useCart();

  // ======================================================
  // SCROLL EFFECT
  // ======================================================

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(
        window.scrollY > 30
      );
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  // ======================================================
  // CLOSE MOBILE MENU
  // ======================================================

  useEffect(() => {

    setMobileOpen(false);
    setProfileOpen(false);

  }, [location]);

  // ======================================================
  // BODY LOCK
  // ======================================================

  useEffect(() => {

    document.body.style.overflow =
      mobileOpen
        ? "hidden"
        : "";

    return () => {
      document.body.style.overflow =
        "";
    };

  }, [mobileOpen]);

  // ======================================================
  // AUTH
  // ======================================================

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (
          currentUser
        ) => {

          setUser(
            currentUser
          );

          if (
            currentUser
          ) {

            const data =
              await getUser(
                currentUser.uid
              );

            setUserData(
              data
            );
          }
        }
      );

    return () =>
      unsubscribe();

  }, []);

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout =
    async () => {

      try {

        await logoutUser();

        navigate(
          "/login"
        );

      } catch (err) {

        console.log(
          err
        );
      }
    };

  return (
    <>
      {/* ====================================================== */}
      {/* NAVBAR */}
      {/* ====================================================== */}

      <motion.nav
        initial={{
          y: -100,
        }}
        animate={{
          y: 0,
        }}
        className={`
        fixed top-0 left-0 right-0
        z-50
        transition-all duration-500
        ${
          scrolled
            ? "bg-black/70 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }
        `}
      >

        <div className="
        max-w-7xl
        mx-auto
        px-4 md:px-6
        ">

          <div className="
          h-20
          flex items-center justify-between
          ">

            {/* ====================================================== */}
            {/* LOGO */}
            {/* ====================================================== */}

            <Link
              to="/"
              className="
              flex items-center gap-3
              group
              "
            >

              {/* ICON */}

              <motion.div
                whileHover={{
                  rotate: 10,
                  scale: 1.1,
                }}
                className="
                relative
                w-12 h-12
                rounded-2xl
                bg-[#39FF14]
                text-black
                flex items-center justify-center
                font-black
                text-xl
                shadow-[0_0_30px_rgba(57,255,20,0.5)]
                "
              >

                IF

                <div className="
                absolute inset-0
                rounded-2xl
                bg-[#39FF14]
                blur-2xl
                opacity-30
                -z-10
                " />

              </motion.div>

              {/* TEXT */}

              <div>

                <h1 className="
                text-2xl md:text-3xl
                font-black
                uppercase
                tracking-wider
                ">

                  Iron
                  {" "}

                  <span className="
                  text-[#39FF14]
                  ">

                    Forge

                  </span>

                </h1>

              </div>

            </Link>

            {/* ====================================================== */}
            {/* DESKTOP MENU */}
            {/* ====================================================== */}

            <div className="
            hidden lg:flex
            items-center gap-2
            ">

              {navLinks.map(
                (link) => (

                  <Link
                    key={link.path}
                    to={link.path}
                    className={`
                    relative
                    px-5 py-3
                    rounded-2xl
                    text-sm
                    font-bold
                    uppercase
                    tracking-wide
                    transition-all duration-300
                    overflow-hidden
                    ${
                      location.pathname ===
                      link.path
                        ? "text-[#39FF14]"
                        : "text-gray-300 hover:text-white"
                    }
                    `}
                  >

                    {/* ACTIVE BG */}

                    {location.pathname ===
                      link.path && (

                      <motion.div
                        layoutId="navbar-active"
                        className="
                        absolute inset-0
                        bg-[#39FF14]/10
                        border border-[#39FF14]/20
                        rounded-2xl
                        "
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="
                    relative z-10
                    ">

                      {link.name}

                    </span>

                  </Link>
                )
              )}

            </div>

            {/* ====================================================== */}
            {/* RIGHT SIDE */}
            {/* ====================================================== */}

            <div className="
            flex items-center gap-3
            ">

              {/* ====================================================== */}
              {/* CART */}
              {/* ====================================================== */}

              <Link
                to="/products"
                className="
                relative
                hidden md:flex
                w-12 h-12
                rounded-2xl
                bg-[#111111]
                border border-white/10
                items-center justify-center
                hover:border-[#39FF14]/40
                transition-all duration-300
                "
              >

                <RiShoppingCart2Line
                  className="
                  text-xl
                  "
                />

                {cartCount > 0 && (

                  <span className="
                  absolute
                  -top-2 -right-2
                  w-6 h-6
                  rounded-full
                  bg-[#39FF14]
                  text-black
                  text-xs
                  font-black
                  flex items-center justify-center
                  ">

                    {cartCount}

                  </span>

                )}

              </Link>

              {/* ====================================================== */}
              {/* USER SECTION */}
              {/* ====================================================== */}

              {user ? (

                <div className="
                relative
                hidden md:block
                ">

                  {/* PROFILE BUTTON */}

                  <button
                    onClick={() =>
                      setProfileOpen(
                        !profileOpen
                      )
                    }
                    className="
                    flex items-center gap-3
                    bg-[#111111]
                    border border-white/10
                    rounded-2xl
                    px-3 py-2
                    hover:border-[#39FF14]/30
                    transition-all duration-300
                    "
                  >

                    {/* AVATAR */}

                    <div className="
                    w-10 h-10
                    rounded-xl
                    bg-[#39FF14]
                    text-black
                    flex items-center justify-center
                    font-black
                    ">

                      {userData?.name
                        ?.charAt(0)}

                    </div>

                    {/* NAME */}

                    <div className="
                    text-left
                    ">

                      <p className="
                      text-sm
                      font-bold
                      ">

                        {
                          userData?.name
                        }

                      </p>

                      <p className="
                      text-xs
                      text-gray-500
                      ">

                        {
                          userData?.plan
                        } Plan

                      </p>

                    </div>

                  </button>

                  {/* ====================================================== */}
                  {/* DROPDOWN */}
                  {/* ====================================================== */}

                  <AnimatePresence>

                    {profileOpen && (

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          y: 20,
                        }}
                        className="
                        absolute
                        right-0 top-[75px]
                        w-[260px]
                        bg-[#0d0d0d]
                        border border-white/10
                        rounded-3xl
                        overflow-hidden
                        shadow-[0_20px_60px_rgba(0,0,0,0.6)]
                        "
                      >

                        {/* USER */}

                        <div className="
                        p-5
                        border-b border-white/10
                        ">

                          <h3 className="
                          font-bold
                          text-lg
                          ">

                            {
                              userData?.name
                            }

                          </h3>

                          <p className="
                          text-sm
                          text-gray-500
                          mt-1
                          truncate
                          ">

                            {
                              userData?.email
                            }

                          </p>

                        </div>

                        {/* LINKS */}

                        <div className="
                        p-3
                        space-y-2
                        ">

                          <Link
                            to={
                              userData?.role ===
                              "admin"
                                ? "/admin"
                                : "/dashboard"
                            }
                            className="
                            flex items-center gap-3
                            px-4 py-3
                            rounded-2xl
                            hover:bg-white/5
                            transition-all
                            "
                          >

                            <RiDashboardFill />

                            Dashboard

                          </Link>

                          <Link
                            to="/profile"
                            className="
                            flex items-center gap-3
                            px-4 py-3
                            rounded-2xl
                            hover:bg-white/5
                            transition-all
                            "
                          >

                            <RiUser3Line />

                            Profile

                          </Link>

                          <button
                            onClick={
                              handleLogout
                            }
                            className="
                            w-full
                            flex items-center gap-3
                            px-4 py-3
                            rounded-2xl
                            text-red-400
                            hover:bg-red-500
                            hover:text-white
                            transition-all
                            "
                          >

                            <RiLogoutBoxRLine />

                            Logout

                          </button>

                        </div>

                      </motion.div>

                    )}

                  </AnimatePresence>

                </div>

              ) : (

                <>
                  {/* LOGIN */}

                  <Link
                    to="/login"
                    className="
                    hidden md:flex
                    px-5 py-3
                    rounded-2xl
                    border border-white/10
                    text-sm
                    font-bold
                    hover:border-[#39FF14]/40
                    transition-all duration-300
                    "
                  >

                    Login

                  </Link>

                  {/* SIGNUP */}

                  <motion.div
                    whileHover={{
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="
                    hidden md:block
                    "
                  >

                    <Link
                      to="/signup"
                      className="
                      relative
                      px-6 py-3
                      rounded-2xl
                      bg-[#39FF14]
                      text-black
                      font-black
                      uppercase
                      tracking-wide
                      overflow-hidden
                      shadow-[0_0_30px_rgba(57,255,20,0.45)]
                      "
                    >

                      Join Now

                    </Link>

                  </motion.div>
                </>
              )}

              {/* ====================================================== */}
              {/* MOBILE MENU BUTTON */}
              {/* ====================================================== */}

              <button
                onClick={() =>
                  setMobileOpen(
                    !mobileOpen
                  )
                }
                className="
                lg:hidden
                w-12 h-12
                rounded-2xl
                bg-[#111111]
                border border-white/10
                flex items-center justify-center
                "
              >

                {mobileOpen ? (

                  <RiCloseLine
                    className="
                    text-2xl
                    "
                  />

                ) : (

                  <RiMenu3Line
                    className="
                    text-2xl
                    "
                  />

                )}

              </button>

            </div>

          </div>

        </div>

      </motion.nav>

      {/* ====================================================== */}
      {/* MOBILE MENU */}
      {/* ====================================================== */}

      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
            fixed inset-0
            z-40
            bg-black/95
            backdrop-blur-2xl
            flex flex-col
            justify-center
            items-center
            lg:hidden
            "
          >

            {/* LINKS */}

            <div className="
            flex flex-col
            items-center gap-4
            ">

              {navLinks.map(
                (
                  link,
                  index
                ) => (

                  <motion.div
                    key={
                      link.path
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
                        0.08,
                    }}
                  >

                    <Link
                      to={
                        link.path
                      }
                      className={`
                      text-3xl
                      font-black
                      uppercase
                      tracking-widest
                      px-8 py-4
                      rounded-3xl
                      transition-all duration-300
                      ${
                        location.pathname ===
                        link.path
                          ? "bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/20"
                          : "text-white hover:text-[#39FF14]"
                      }
                      `}
                    >

                      {
                        link.name
                      }

                    </Link>

                  </motion.div>
                )
              )}

            </div>

            {/* BUTTONS */}

            <div className="
            mt-12
            flex flex-col
            gap-4
            w-[260px]
            ">

              {user ? (

                <>
                  <Link
                    to={
                      userData?.role ===
                      "admin"
                        ? "/admin"
                        : "/dashboard"
                    }
                    className="
                    py-4
                    rounded-2xl
                    bg-[#39FF14]
                    text-black
                    font-black
                    text-center
                    uppercase
                    "
                  >

                    Dashboard

                  </Link>

                  <button
                    onClick={
                      handleLogout
                    }
                    className="
                    py-4
                    rounded-2xl
                    border border-red-500/30
                    text-red-400
                    font-bold
                    "
                  >

                    Logout

                  </button>
                </>

              ) : (

                <>
                  <Link
                    to="/login"
                    className="
                    py-4
                    rounded-2xl
                    border border-white/10
                    text-center
                    font-bold
                    "
                  >

                    Login

                  </Link>

                  <Link
                    to="/signup"
                    className="
                    py-4
                    rounded-2xl
                    bg-[#39FF14]
                    text-black
                    font-black
                    text-center
                    uppercase
                    "
                  >

                    Join Now

                  </Link>
                </>
              )}

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
};

export default Navbar;