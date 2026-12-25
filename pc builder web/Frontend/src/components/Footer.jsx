import { useState } from "react";

import { Link } from "react-router-dom";

import {
    Sparkles,
    Heart,
    Send,
    ArrowUp,
} from "lucide-react";

import {
    FaDiscord,
    FaYoutube,
    FaInstagram,
    FaTwitch,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import { motion } from "framer-motion";


/* ==========================================
   FOOTER LINKS
========================================== */

const footerLinks = {
    shop: [
        {
            name: "GPUs",
            path: "/shop/gpu",
        },
        {
            name: "CPUs",
            path: "/shop/cpu",
        },
        {
            name: "Motherboards",
            path: "/shop/motherboard",
        },
        {
            name: "RAM",
            path: "/shop/ram",
        },
        {
            name: "Storage",
            path: "/shop/storage",
        },
    ],

    support: [
        {
            name: "About Us",
            path: "/about",
        },
        {
            name: "Contact",
            path: "/contact",
        },
        {
            name: "Shipping Info",
            path: "/about",
        },
        {
            name: "Returns",
            path: "/about",
        },
        {
            name: "FAQ",
            path: "/about",
        },
    ],

    community: [
        {
            name: "Showcase",
            path: "/showcase",
        },
        {
            name: "PC Builder",
            path: "/builder",
        },
        {
            name: "Build Guides",
            path: "/about",
        },
        {
            name: "Blog",
            path: "/about",
        },
    ],
};


/* ==========================================
   SOCIAL LINKS
========================================== */

const socialLinks = [
    {
        name: "Discord",
        icon: FaDiscord,
        href: "#",
    },
    {
        name: "X",
        icon: FaXTwitter,
        href: "#",
    },
    {
        name: "YouTube",
        icon: FaYoutube,
        href: "#",
    },
    {
        name: "Instagram",
        icon: FaInstagram,
        href: "#",
    },
    {
        name: "Twitch",
        icon: FaTwitch,
        href: "#",
    },
];


function Footer() {

    /* ==========================================
       NEWSLETTER
    ========================================== */

    const [email, setEmail] = useState("");

    const [submitted, setSubmitted] =
        useState(false);


    const handleNewsletter = (e) => {

        e.preventDefault();

        if (!email.trim()) return;

        setSubmitted(true);

        setEmail("");

        setTimeout(() => {

            setSubmitted(false);

        }, 3000);

    };


    /* ==========================================
       SCROLL TOP
    ========================================== */

    const scrollToTop = () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    };


    return (

        <footer
            className="
                relative
                overflow-hidden
                bg-[#02030F]
                border-t
                border-purple-500/10
            "
        >

            {/* ==========================================
                BACKGROUND GRID
            ========================================== */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.025]
                    pointer-events-none
                    bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)]
                    bg-[size:60px_60px]
                "
            />


            {/* ==========================================
                CYAN GLOW
            ========================================== */}

            <motion.div
                animate={{
                    x: [0, 30, 0],
                    y: [0, -25, 0],
                }}

                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}

                className="
                    absolute
                    top-0
                    left-0
                    w-[320px]
                    h-[320px]
                    rounded-full
                    bg-cyan-500/10
                    blur-[120px]
                    pointer-events-none
                "
            />


            {/* ==========================================
                PURPLE GLOW
            ========================================== */}

            <motion.div
                animate={{
                    x: [0, -30, 0],
                    y: [0, 30, 0],
                }}

                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}

                className="
                    absolute
                    right-0
                    bottom-0
                    w-[320px]
                    h-[320px]
                    rounded-full
                    bg-purple-600/10
                    blur-[120px]
                    pointer-events-none
                "
            />


            {/* ==========================================
                CONTENT
            ========================================== */}

            <div
                className="
                    relative
                    z-10
                    max-w-7xl
                    mx-auto
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >


                {/* ==========================================
                    TOP SECTION
                ========================================== */}

                <div
                    className="
                        py-16
                        md:py-20
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        lg:grid-cols-5
                        gap-12
                        lg:gap-10
                    "
                >


                    {/* ==========================================
                        BRAND
                    ========================================== */}

                    <div className="lg:col-span-2">

                        <Link
                            to="/"
                            className="
                                inline-flex
                                items-center
                                gap-3
                                mb-6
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
                                    w-11
                                    h-11
                                    rounded-xl
                                    bg-gradient-to-br
                                    from-cyan-500
                                    to-purple-600
                                    flex
                                    items-center
                                    justify-center
                                    shadow-[0_0_25px_rgba(0,255,255,0.2)]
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
                                        text-xl
                                        font-black
                                        tracking-wide
                                        text-white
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
                                        text-[9px]
                                        text-gray-500
                                        uppercase
                                        tracking-[3px]
                                    "
                                >
                                    Gaming Store
                                </p>

                            </div>

                        </Link>


                        {/* DESCRIPTION */}

                        <p
                            className="
                                text-gray-400
                                text-sm
                                leading-7
                                max-w-md
                                mb-8
                            "
                        >
                            Build your dream gaming PC with
                            premium components, futuristic
                            aesthetics, and our intelligent
                            custom PC builder.
                        </p>


                        {/* ==========================================
                            SOCIAL ICONS
                        ========================================== */}

                        <div
                            className="
                                flex
                                items-center
                                gap-3
                                flex-wrap
                            "
                        >

                            {socialLinks.map(
                                (social) => {

                                    const Icon =
                                        social.icon;

                                    return (

                                        <motion.a
                                            key={
                                                social.name
                                            }

                                            href={
                                                social.href
                                            }

                                            aria-label={
                                                social.name
                                            }

                                            whileHover={{
                                                y: -5,
                                                scale: 1.08,
                                            }}

                                            whileTap={{
                                                scale: 0.92,
                                            }}

                                            className="
                                                w-11
                                                h-11
                                                rounded-xl
                                                border
                                                border-purple-500/15
                                                bg-[#0B1020]
                                                flex
                                                items-center
                                                justify-center
                                                text-gray-400
                                                hover:text-cyan-400
                                                hover:border-cyan-400/30
                                                hover:bg-cyan-400/5
                                                transition-all
                                                duration-300
                                            "
                                        >

                                            <Icon
                                                className="
                                                    w-[18px]
                                                    h-[18px]
                                                "
                                            />

                                        </motion.a>

                                    );

                                }
                            )}

                        </div>

                    </div>


                    {/* ==========================================
                        SHOP
                    ========================================== */}

                    <FooterColumn
                        title="Shop"
                        links={
                            footerLinks.shop
                        }
                    />


                    {/* ==========================================
                        SUPPORT
                    ========================================== */}

                    <FooterColumn
                        title="Support"
                        links={
                            footerLinks.support
                        }
                    />


                    {/* ==========================================
                        COMMUNITY
                    ========================================== */}

                    <FooterColumn
                        title="Community"
                        links={
                            footerLinks.community
                        }
                    />

                </div>


                {/* ==========================================
                    BOTTOM
                ========================================== */}

                <div
                    className="
                        py-7
                        border-t
                        border-purple-500/10
                        flex
                        flex-col
                        lg:flex-row
                        items-center
                        justify-between
                        gap-6
                    "
                >

                    {/* COPYRIGHT */}

                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            text-gray-500
                            text-sm
                            text-center
                        "
                    >

                        <Heart
                            className="
                                w-4
                                h-4
                                text-purple-400
                                fill-purple-400/20
                            "
                        />

                        <span>
                            © 2026 CyberRig.
                            All rights reserved.
                        </span>

                    </div>


                    {/* NEWSLETTER */}

                    <form
                        onSubmit={
                            handleNewsletter
                        }

                        className="
                            w-full
                            lg:w-auto
                        "
                    >

                        <div
                            className="
                                flex
                                flex-col
                                sm:flex-row
                                items-center
                                gap-3
                            "
                        >

                            <input
                                type="email"

                                placeholder="
                                    Enter your email for deals
                                "

                                value={email}

                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }

                                required

                                className="
                                    w-full
                                    sm:w-[280px]
                                    bg-[#0B1020]
                                    border
                                    border-purple-500/20
                                    rounded-xl
                                    px-5
                                    py-3
                                    text-sm
                                    text-white
                                    placeholder-gray-500
                                    focus:outline-none
                                    focus:border-cyan-400/50
                                    focus:ring-1
                                    focus:ring-cyan-400/20
                                    transition
                                "
                            />


                            <motion.button
                                whileHover={{
                                    scale: 1.04,
                                }}

                                whileTap={{
                                    scale: 0.96,
                                }}

                                type="submit"

                                className="
                                    group
                                    w-full
                                    sm:w-auto
                                    bg-gradient-to-r
                                    from-purple-600
                                    to-purple-700
                                    hover:from-purple-500
                                    hover:to-purple-600
                                    px-6
                                    py-3
                                    rounded-xl
                                    text-sm
                                    font-semibold
                                    flex
                                    items-center
                                    justify-center
                                    gap-2
                                    whitespace-nowrap
                                    shadow-[0_0_20px_rgba(124,58,237,0.15)]
                                    transition-all
                                "
                            >

                                {submitted ? (

                                    "Subscribed!"

                                ) : (

                                    <>

                                        Subscribe

                                        <Send
                                            className="
                                                w-4
                                                h-4
                                                group-hover:translate-x-1
                                                transition
                                            "
                                        />

                                    </>

                                )}

                            </motion.button>

                        </div>

                    </form>


                    {/* SCROLL TOP */}

<motion.button
    whileHover={{
        y: -4,
        scale: 1.05,
    }}
    whileTap={{
        scale: 0.92,
    }}
    onClick={scrollToTop}
    aria-label="Back to top"
    className="
        fixed
        right-6
        bottom-6
        z-50
        w-12
        h-12
        rounded-2xl
        border
        border-cyan-400/20
        bg-[#0B1020]/90
        backdrop-blur-xl
        flex
        items-center
        justify-center
        text-gray-400
        hover:text-cyan-400
        hover:border-cyan-400/50
        hover:bg-cyan-400/10
        shadow-[0_10px_30px_rgba(0,0,0,0.35)]
        transition-all
        duration-300
    "
>
    <ArrowUp className="w-5 h-5" />
</motion.button>

                </div>

            </div>

        </footer>

    );
}


/* ==========================================
   FOOTER COLUMN
========================================== */

function FooterColumn({
    title,
    links,
}) {

    return (

        <div>

            <h3
                className="
                    text-white
                    font-bold
                    text-lg
                    mb-6
                "
            >
                {title}
            </h3>


            <ul className="space-y-4">

                {links.map(
                    (link) => (

                        <li
                            key={link.name}
                        >

                            <Link
                                to={link.path}

                                className="
                                    text-gray-400
                                    hover:text-cyan-400
                                    transition
                                    duration-300
                                    text-sm
                                    inline-flex
                                    items-center
                                    hover:translate-x-1
                                "
                            >

                                {link.name}

                            </Link>

                        </li>

                    )
                )}

            </ul>

        </div>

    );
}


export default Footer;