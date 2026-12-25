import { useState, useEffect } from "react";

import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    ShoppingCart,
    Menu,
    X,
    Sparkles,
    User,
    LogIn,
    LayoutDashboard,
    LogOut,
    ShieldCheck,
} from "lucide-react";

import {
    motion,
    AnimatePresence,
} from "framer-motion";

import { useCart } from "../context/CartContext";

import {
    onAuthStateChanged,
    signOut,
} from "firebase/auth";

import { auth } from "../firebase/auth";


/* ==========================================
   NAVIGATION LINKS
========================================== */

const navLinks = [
    {
        name: "Home",
        path: "/",
    },
    {
        name: "PC Builder",
        path: "/builder",
    },
    {
        name: "Shop",
        path: "/shop",
    },
    {
        name: "Showcase",
        path: "/showcase",
    },
    {
        name: "About",
        path: "/about",
    },
    {
        name: "Contact",
        path: "/contact",
    },
];


function Navbar() {

    /* ==========================================
       STATES
    ========================================== */

    const [isScrolled, setIsScrolled] =
        useState(false);

    const [isMobileOpen, setIsMobileOpen] =
        useState(false);

    const [user, setUser] =
        useState(null);


    /* ==========================================
       ROUTER
    ========================================== */

    const location = useLocation();

    const navigate = useNavigate();


    /* ==========================================
       ADMIN CHECK
    ========================================== */

    const isAdmin =
        localStorage.getItem("cyberrig-admin") === "true";


    /* ==========================================
       CART
    ========================================== */

    const { totalItems } = useCart();


    /* ==========================================
       FIREBASE AUTH
    ========================================== */

    useEffect(() => {

        const unsubscribe =
            onAuthStateChanged(
                auth,
                (currentUser) => {

                    setUser(currentUser);

                }
            );

        return () => unsubscribe();

    }, []);


    /* ==========================================
       LOGOUT
    ========================================== */

    const handleLogout = async () => {

        try {

            localStorage.removeItem(
                "cyberrig-admin"
            );

            if (user) {

                await signOut(auth);

            }

            setIsMobileOpen(false);

            navigate("/login");

        } catch (error) {

            console.error(
                "Logout error:",
                error
            );

        }

    };


    /* ==========================================
       SCROLL EFFECT
    ========================================== */

    useEffect(() => {

        const handleScroll = () => {

            setIsScrolled(
                window.scrollY > 20
            );

        };

        window.addEventListener(
            "scroll",
            handleScroll
        );

        return () => {

            window.removeEventListener(
                "scroll",
                handleScroll
            );

        };

    }, []);


    /* ==========================================
       CLOSE MOBILE MENU
       WHEN ROUTE CHANGES
    ========================================== */

    useEffect(() => {

        setIsMobileOpen(false);

    }, [location.pathname]);


    /* ==========================================
       LOCK BODY SCROLL
       WHEN MOBILE MENU IS OPEN
    ========================================== */

    useEffect(() => {

        if (isMobileOpen) {

            document.body.style.overflow = "hidden";

        } else {

            document.body.style.overflow = "";

        }

        return () => {

            document.body.style.overflow = "";

        };

    }, [isMobileOpen]);


    /* ==========================================
       NAV LINK CLICK
    ========================================== */

    const handleMobileLinkClick = () => {

        setIsMobileOpen(false);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    };


    return (

        <>
            {/* ==========================================
                NAVBAR
            ========================================== */}

            <motion.nav
                initial={{
                    y: -80,
                    opacity: 0,
                }}

                animate={{
                    y: 0,
                    opacity: 1,
                }}

                transition={{
                    duration: 0.6,
                    ease: "easeOut",
                }}

                className={`
                    fixed
                    top-0
                    left-0
                    right-0
                    z-50
                    transition-all
                    duration-500

                    ${
                        isScrolled
                            ? `
                                bg-[#02030F]/90
                                backdrop-blur-2xl
                                border-b
                                border-purple-500/10
                                py-3
                                shadow-[0_10px_40px_rgba(0,0,0,0.35)]
                              `
                            : `
                                bg-[#02030F]/60
                                backdrop-blur-xl
                                py-4
                              `
                    }
                `}
            >

                {/* Background */}

                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-cyan-500/[0.03]
                        via-transparent
                        to-purple-500/[0.04]
                        pointer-events-none
                    "
                />


                {/* ==========================================
                    NAV INNER
                ========================================== */}

                <div
                    className="
                        relative
                        max-w-7xl
                        mx-auto
                        px-4
                        sm:px-6
                        lg:px-8
                        flex
                        items-center
                        justify-between
                    "
                >


                    {/* ==========================================
                        LOGO
                    ========================================== */}

                    <Link
                        to="/"
                        onClick={() =>
                            setIsMobileOpen(false)
                        }
                        className="
                            flex
                            items-center
                            gap-3
                            shrink-0
                            group
                        "
                    >

                        <motion.div
                            whileHover={{
                                rotate: 10,
                                scale: 1.08,
                            }}

                            whileTap={{
                                scale: 0.95,
                            }}

                            className="
                                w-10
                                h-10
                                sm:w-11
                                sm:h-11
                                rounded-2xl
                                bg-gradient-to-br
                                from-cyan-500
                                to-purple-600
                                flex
                                items-center
                                justify-center
                                shadow-[0_0_25px_rgba(0,255,255,0.22)]
                            "
                        >

                            <Sparkles
                                className="
                                    w-5
                                    h-5
                                    text-white
                                "
                            />

                        </motion.div>


                        <div>

                            <h1
                                className="
                                    text-lg
                                    sm:text-xl
                                    font-black
                                    tracking-wide
                                    text-white
                                    leading-none
                                "
                            >

                                CYBER

                                <span
                                    className="
                                        bg-gradient-to-r
                                        from-cyan-400
                                        to-purple-500
                                        bg-clip-text
                                        text-transparent
                                    "
                                >
                                    RIG
                                </span>

                            </h1>


                            <p
                                className="
                                    text-[8px]
                                    sm:text-[10px]
                                    text-gray-500
                                    uppercase
                                    tracking-[2px]
                                    sm:tracking-[3px]
                                    mt-1
                                "
                            >
                                Gaming Store
                            </p>

                        </div>

                    </Link>


                    {/* ==========================================
                        DESKTOP NAV
                    ========================================== */}

                    <div
                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-6
                            xl:gap-8
                        "
                    >

                        {navLinks.map(
                            (link) => {

                                const isActive =
                                    location.pathname ===
                                    link.path;

                                return (

                                    <motion.div
                                        key={link.path}

                                        whileHover={{
                                            y: -2,
                                        }}
                                    >

                                        <Link
                                            to={link.path}

                                            className={`
                                                relative
                                                text-sm
                                                font-medium
                                                transition-colors
                                                duration-300

                                                ${
                                                    isActive
                                                        ? "text-white"
                                                        : "text-gray-400 hover:text-white"
                                                }
                                            `}
                                        >

                                            {link.name}


                                            {/* Active underline */}

                                            {isActive && (

                                                <motion.span
                                                    layoutId="navbar-active"
                                                    className="
                                                        absolute
                                                        -bottom-2
                                                        left-0
                                                        right-0
                                                        h-[2px]
                                                        rounded-full
                                                        bg-gradient-to-r
                                                        from-cyan-400
                                                        to-purple-500
                                                    "
                                                />

                                            )}

                                        </Link>

                                    </motion.div>

                                );

                            }
                        )}

                    </div>


                    {/* ==========================================
                        DESKTOP RIGHT SIDE
                    ========================================== */}

                    <div
                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-3
                        "
                    >

                        {/* AUTH */}

                        {(user || isAdmin) ? (

                            <>

                                {/* USER INFO */}

                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        bg-[#0B1020]
                                        border
                                        border-purple-500/20
                                        rounded-2xl
                                        px-3
                                        py-2
                                    "
                                >

                                    <div
                                        className="
                                            w-9
                                            h-9
                                            rounded-full
                                            bg-gradient-to-br
                                            from-cyan-500
                                            to-purple-600
                                            flex
                                            items-center
                                            justify-center
                                            font-bold
                                            text-white
                                            uppercase
                                        "
                                    >

                                        {isAdmin
                                            ? "A"
                                            : user?.email
                                                ?.charAt(0)}

                                    </div>


                                    <div
                                        className="
                                            max-w-[140px]
                                        "
                                    >

                                        <p
                                            className="
                                                text-sm
                                                font-semibold
                                                text-white
                                                truncate
                                            "
                                        >

                                            {isAdmin
                                                ? "Admin"
                                                : user?.displayName ||
                                                  "Cyber User"}

                                        </p>


                                        <p
                                            className="
                                                text-xs
                                                text-gray-500
                                                truncate
                                            "
                                        >

                                            {isAdmin
                                                ? "admin@gmail.com"
                                                : user?.email}

                                        </p>

                                    </div>

                                </div>


                                {/* USER DASHBOARD */}

                                {!isAdmin && (

                                    <Link
                                        to="/user-dashboard"
                                    >

                                        <IconButton
                                            title="Dashboard"
                                        >
                                            <LayoutDashboard
                                                className="
                                                    w-5
                                                    h-5
                                                    text-gray-300
                                                "
                                            />
                                        </IconButton>

                                    </Link>

                                )}


                                {/* ADMIN DASHBOARD */}

                                {isAdmin && (

                                    <Link
                                        to="/admin-dashboard"
                                    >

                                        <IconButton
                                            title="Admin Dashboard"
                                            cyan
                                        >
                                            <ShieldCheck
                                                className="
                                                    w-5
                                                    h-5
                                                    text-cyan-400
                                                "
                                            />
                                        </IconButton>

                                    </Link>

                                )}


                                {/* LOGOUT */}

                                <IconButton
                                    title="Logout"
                                    danger
                                    onClick={handleLogout}
                                >

                                    <LogOut
                                        className="
                                            w-5
                                            h-5
                                            text-red-400
                                        "
                                    />

                                </IconButton>

                            </>

                        ) : (

                            <>

                                {/* LOGIN */}

                                <Link to="/login">

                                    <IconButton
                                        title="Login"
                                    >

                                        <LogIn
                                            className="
                                                w-5
                                                h-5
                                                text-gray-300
                                            "
                                        />

                                    </IconButton>

                                </Link>


                                {/* SIGNUP */}

                                <Link to="/signup">

                                    <IconButton
                                        title="Sign Up"
                                    >

                                        <User
                                            className="
                                                w-5
                                                h-5
                                                text-gray-300
                                            "
                                        />

                                    </IconButton>

                                </Link>

                            </>

                        )}


                        {/* CART */}

                        <Link
                            to="/cart"
                            className="relative"
                        >

                            <IconButton
                                title="Cart"
                            >

                                <ShoppingCart
                                    className="
                                        w-5
                                        h-5
                                        text-gray-300
                                    "
                                />


                                {totalItems > 0 && (

                                    <span
                                        className="
                                            absolute
                                            -top-1.5
                                            -right-1.5
                                            min-w-[20px]
                                            h-5
                                            px-1
                                            rounded-full
                                            bg-gradient-to-r
                                            from-cyan-500
                                            to-purple-600
                                            text-[10px]
                                            font-bold
                                            flex
                                            items-center
                                            justify-center
                                            text-white
                                            border
                                            border-[#02030F]
                                        "
                                    >

                                        {totalItems}

                                    </span>

                                )}

                            </IconButton>

                        </Link>

                    </div>


                    {/* ==========================================
                        MOBILE RIGHT SIDE
                    ========================================== */}

                    <div
                        className="
                            flex
                            lg:hidden
                            items-center
                            gap-2
                        "
                    >

                        {/* MOBILE CART */}

                        <Link
                            to="/cart"
                            className="relative"
                        >

                            <motion.button
                                whileTap={{
                                    scale: 0.9,
                                }}

                                className="
                                    relative
                                    w-10
                                    h-10
                                    rounded-xl
                                    border
                                    border-purple-500/20
                                    bg-[#0B1020]/80
                                    flex
                                    items-center
                                    justify-center
                                "
                            >

                                <ShoppingCart
                                    className="
                                        w-5
                                        h-5
                                        text-gray-300
                                    "
                                />


                                {totalItems > 0 && (

                                    <span
                                        className="
                                            absolute
                                            -top-1
                                            -right-1
                                            min-w-[18px]
                                            h-[18px]
                                            rounded-full
                                            bg-gradient-to-r
                                            from-cyan-500
                                            to-purple-600
                                            text-[9px]
                                            font-bold
                                            flex
                                            items-center
                                            justify-center
                                        "
                                    >
                                        {totalItems}
                                    </span>

                                )}

                            </motion.button>

                        </Link>


                        {/* ==========================================
                            HAMBURGER TOGGLE
                        ========================================== */}

                        <motion.button
                            whileTap={{
                                scale: 0.9,
                            }}

                            onClick={() =>
                                setIsMobileOpen(
                                    !isMobileOpen
                                )
                            }

                            aria-label={
                                isMobileOpen
                                    ? "Close menu"
                                    : "Open menu"
                            }

                            className="
                                w-10
                                h-10
                                rounded-xl
                                border
                                border-purple-500/20
                                bg-[#0B1020]/80
                                flex
                                items-center
                                justify-center
                                text-gray-300
                                hover:text-white
                                hover:border-purple-500/40
                                transition
                            "
                        >

                            {isMobileOpen ? (

                                <X
                                    className="w-5 h-5"
                                />

                            ) : (

                                <Menu
                                    className="w-5 h-5"
                                />

                            )}

                        </motion.button>

                    </div>

                </div>

            </motion.nav>


            {/* ==========================================
                MOBILE MENU
            ========================================== */}

            <AnimatePresence>

                {isMobileOpen && (

                    <>

                        {/* BACKDROP */}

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

                            onClick={() =>
                                setIsMobileOpen(false)
                            }

                            className="
                                fixed
                                inset-0
                                z-40
                                bg-black/60
                                backdrop-blur-sm
                                lg:hidden
                            "
                        />


                        {/* MENU PANEL */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: -20,
                                scale: 0.98,
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}

                            exit={{
                                opacity: 0,
                                y: -20,
                                scale: 0.98,
                            }}

                            transition={{
                                duration: 0.25,
                                ease: "easeOut",
                            }}

                            className="
                                fixed
                                top-[76px]
                                left-3
                                right-3
                                z-50
                                lg:hidden
                                rounded-3xl
                                border
                                border-purple-500/15
                                bg-[#050714]/95
                                backdrop-blur-2xl
                                shadow-[0_25px_80px_rgba(0,0,0,0.55)]
                                overflow-hidden
                            "
                        >

                            <div className="p-4">


                                {/* MOBILE NAV LINKS */}

                                <div
                                    className="
                                        flex
                                        flex-col
                                        gap-1
                                    "
                                >

                                    {navLinks.map(
                                        (link) => {

                                            const isActive =
                                                location.pathname ===
                                                link.path;

                                            return (

                                                <Link
                                                    key={link.path}
                                                    to={link.path}
                                                    onClick={
                                                        handleMobileLinkClick
                                                    }

                                                    className={`
                                                        relative
                                                        px-4
                                                        py-3.5
                                                        rounded-xl
                                                        text-sm
                                                        font-medium
                                                        transition-all
                                                        duration-200

                                                        ${
                                                            isActive
                                                                ? `
                                                                    text-white
                                                                    bg-gradient-to-r
                                                                    from-cyan-500/10
                                                                    to-purple-500/10
                                                                    border
                                                                    border-purple-500/10
                                                                  `
                                                                : `
                                                                    text-gray-400
                                                                    hover:text-white
                                                                    hover:bg-white/[0.04]
                                                                  `
                                                        }
                                                    `}
                                                >

                                                    <span
                                                        className="
                                                            flex
                                                            items-center
                                                            justify-between
                                                        "
                                                    >

                                                        {link.name}


                                                        {isActive && (

                                                            <span
                                                                className="
                                                                    w-1.5
                                                                    h-1.5
                                                                    rounded-full
                                                                    bg-cyan-400
                                                                    shadow-[0_0_10px_rgba(34,211,238,0.8)]
                                                                "
                                                            />

                                                        )}

                                                    </span>

                                                </Link>

                                            );

                                        }
                                    )}

                                </div>


                                {/* DIVIDER */}

                                <div
                                    className="
                                        h-px
                                        bg-white/[0.06]
                                        my-4
                                    "
                                />


                                {/* MOBILE ACCOUNT */}

                                {(user || isAdmin) ? (

                                    <div className="space-y-2">

                                        {/* PROFILE */}

                                        <div
                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                px-4
                                                py-3
                                                rounded-2xl
                                                bg-[#0B1020]
                                                border
                                                border-purple-500/10
                                            "
                                        >

                                            <div
                                                className="
                                                    w-10
                                                    h-10
                                                    rounded-full
                                                    bg-gradient-to-br
                                                    from-cyan-500
                                                    to-purple-600
                                                    flex
                                                    items-center
                                                    justify-center
                                                    font-bold
                                                "
                                            >

                                                {isAdmin
                                                    ? "A"
                                                    : user?.email
                                                        ?.charAt(0)
                                                        ?.toUpperCase()}

                                            </div>


                                            <div className="min-w-0">

                                                <p
                                                    className="
                                                        text-sm
                                                        font-semibold
                                                        text-white
                                                    "
                                                >

                                                    {isAdmin
                                                        ? "Admin"
                                                        : user?.displayName ||
                                                          "Cyber User"}

                                                </p>


                                                <p
                                                    className="
                                                        text-xs
                                                        text-gray-500
                                                        truncate
                                                    "
                                                >

                                                    {isAdmin
                                                        ? "admin@gmail.com"
                                                        : user?.email}

                                                </p>

                                            </div>

                                        </div>


                                        {/* DASHBOARD */}

                                        <Link
                                            to={
                                                isAdmin
                                                    ? "/admin-dashboard"
                                                    : "/user-dashboard"
                                            }

                                            onClick={
                                                handleMobileLinkClick
                                            }

                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                px-4
                                                py-3
                                                rounded-xl
                                                text-gray-300
                                                hover:text-white
                                                hover:bg-white/[0.04]
                                            "
                                        >

                                            {isAdmin ? (

                                                <ShieldCheck
                                                    className="
                                                        w-5
                                                        h-5
                                                        text-cyan-400
                                                    "
                                                />

                                            ) : (

                                                <LayoutDashboard
                                                    className="
                                                        w-5
                                                        h-5
                                                        text-gray-300
                                                    "
                                                />

                                            )}

                                            {isAdmin
                                                ? "Admin Dashboard"
                                                : "My Dashboard"}

                                        </Link>


                                        {/* LOGOUT */}

                                        <button
                                            onClick={
                                                handleLogout
                                            }

                                            className="
                                                w-full
                                                flex
                                                items-center
                                                gap-3
                                                px-4
                                                py-3
                                                rounded-xl
                                                text-red-400
                                                hover:bg-red-500/10
                                                transition
                                                text-left
                                            "
                                        >

                                            <LogOut
                                                className="
                                                    w-5
                                                    h-5
                                                "
                                            />

                                            Logout

                                        </button>

                                    </div>

                                ) : (

                                    /* LOGIN / SIGNUP */

                                    <div
                                        className="
                                            grid
                                            grid-cols-2
                                            gap-3
                                        "
                                    >

                                        <Link
                                            to="/login"
                                            onClick={
                                                handleMobileLinkClick
                                            }

                                            className="
                                                flex
                                                items-center
                                                justify-center
                                                gap-2
                                                py-3
                                                rounded-xl
                                                border
                                                border-purple-500/20
                                                bg-[#0B1020]
                                                text-gray-300
                                                hover:text-white
                                                hover:border-purple-500/40
                                                transition
                                            "
                                        >

                                            <LogIn
                                                className="
                                                    w-4
                                                    h-4
                                                "
                                            />

                                            Login

                                        </Link>


                                        <Link
                                            to="/signup"
                                            onClick={
                                                handleMobileLinkClick
                                            }

                                            className="
                                                flex
                                                items-center
                                                justify-center
                                                gap-2
                                                py-3
                                                rounded-xl
                                                bg-gradient-to-r
                                                from-cyan-500
                                                to-purple-600
                                                text-white
                                                font-semibold
                                                shadow-[0_0_20px_rgba(124,58,237,0.25)]
                                            "
                                        >

                                            <User
                                                className="
                                                    w-4
                                                    h-4
                                                "
                                            />

                                            Sign Up

                                        </Link>

                                    </div>

                                )}

                            </div>

                        </motion.div>

                    </>

                )}

            </AnimatePresence>

        </>

    );
}


/* ==========================================
   REUSABLE ICON BUTTON
========================================== */

function IconButton({
    children,
    onClick,
    title,
    danger = false,
    cyan = false,
}) {

    return (

        <motion.button
            whileHover={{
                scale: 1.06,
            }}

            whileTap={{
                scale: 0.94,
            }}

            onClick={onClick}

            title={title}

            className={`
                w-11
                h-11
                rounded-xl
                border
                flex
                items-center
                justify-center
                transition-all
                duration-200

                ${
                    danger
                        ? `
                            border-red-500/20
                            bg-red-500/10
                            hover:bg-red-500/20
                          `
                        : cyan
                            ? `
                                border-cyan-500/30
                                bg-cyan-500/10
                                hover:bg-cyan-500/20
                              `
                            : `
                                border-purple-500/20
                                bg-[#0B1020]
                                hover:bg-purple-500/10
                                hover:border-purple-500/40
                              `
                }
            `}
        >

            {children}

        </motion.button>

    );
}


export default Navbar;