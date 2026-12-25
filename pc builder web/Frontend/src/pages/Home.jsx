import {
  Sparkles,
  ArrowRight,
  Zap,
  Star,
  ShieldCheck,
  Heart,
  Cpu,
  Truck,
  Headphones,
  Shield,
  Wrench,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// HERO IMAGE
import heroPc from "../assets/hero-pc.jpg";

// FEATURED BUILDS
import build1 from "../assets/build1.jpg";
import build2 from "../assets/build2.jpg";
import build3 from "../assets/build3.jpg";
import build4 from "../assets/build4.jpg";
import build5 from "../assets/build5.jpg";


// COMPONENTS
import component1 from "../assets/component1.jpg";
import component2 from "../assets/component2.jpg";
import component3 from "../assets/component3.jpg";
import component4 from "../assets/component4.jpg";
import component5 from "../assets/component5.jpg";
import component6 from "../assets/component6.jpg";
import component7 from "../assets/component7.jpg";


// AVATARS
import avatar1 from "../assets/avatar1.jpg";
import avatar2 from "../assets/avatar2.jpg";
import avatar3 from "../assets/avatar3.jpg";
import avatar4 from "../assets/avatar4.jpg";

const featuredBuilds = [
  {
    title: "Cyber Phantom",
    image: build1,
    price: "$4,299",
    fps: "240 FPS",
    usage: "Gaming",
  },
  {
    title: "Neon Storm",
    image: build2,
    price: "$2,199",
    fps: "200 FPS",
    usage: "Gaming",
  },
  {
    title: "Stealth Warrior",
    image: build3,
    price: "$1,999",
    fps: "180 FPS",
    usage: "Competitive",
  },
  {
    title: "Stream Master",
    image: build4,
    price: "$5,499",
    fps: "220 FPS",
    usage: "Streaming",
  },
  {
    title: "Budget Beast",
    image: build5,
    price: "$999",
    fps: "144 FPS",
    usage: "Budget",
  },
 
];

const products = [
  {
    image: component1,
    title: "ASUS ROG RTX 4090",
    price: "$1,999",
    category: "GPU",
  },
  {
    image: component2,
    title: "AMD Radeon RX 7900",
    price: "$999",
    category: "GPU",
  },
  {
    image: component3,
    title: "Intel Core i9-14900K",
    price: "$589",
    category: "CPU",
  },
  {
    image: component4,
    title: "Ryzen 7 7800X3D",
    price: "$449",
    category: "CPU",
  },
  {
    image: component5,
    title: "Corsair RGB RAM",
    price: "$189",
    category: "RAM",
  },
  {
    image: component6,
    title: "Samsung 990 Pro SSD",
    price: "$209",
    category: "Storage",
  },
  {
    image: component7,
    title: "NZXT H9 Elite",
    price: "$239",
    category: "Case",
  },
 
];

const reviews = [
  {
    avatar: avatar1,
    name: "Alex Rodriguez",
    text: "CyberRig made building my dream PC incredibly easy. Amazing UI and compatibility checker.",
  },
  {
    avatar: avatar2,
    name: "Sarah Chen",
    text: "Best PC builder experience I’ve ever used. Everything feels premium.",
  },
  {
    avatar: avatar3,
    name: "Marcus Johnson",
    text: "Component selection is top-tier and animations are beautiful.",
  },
  {
    avatar: avatar4,
    name: "Emily Parker",
    text: "Highly recommended for gamers and creators alike.",
  },
];

const features = [
  {
    icon: Cpu,
    title: "Premium Components",
    desc: "Only top-tier hardware from trusted brands.",
  },
  {
    icon: Shield,
    title: "3-Year Warranty",
    desc: "Complete peace of mind with all builds.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "Fast worldwide shipping on all systems.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Dedicated support team always available.",
  },
  {
    icon: Wrench,
    title: "Custom Builds",
    desc: "Build exactly what you need with ease.",
  },
  {
    icon: Zap,
    title: "Performance Tested",
    desc: "Every build is benchmarked and stress tested.",
  },
];

function Home() {
  return (
    <div className="bg-[#02030F] text-white overflow-hidden">

      {/* HERO */}

      <section className="relative min-h-screen flex items-center overflow-hidden pt-24">

        {/* GRID */}

        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* BLURS */}

        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 left-20 w-[400px] h-[400px] bg-cyan-500/10 blur-[140px] rounded-full"
        />

        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-[400px] h-[400px] bg-purple-600/10 blur-[140px] rounded-full"
        />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-[#111827]/40 mb-8">

              <Zap className="w-4 h-4 text-cyan-400" />

              <span className="text-sm text-gray-300">
                Next-Gen Gaming PCs
              </span>

            </div>

            <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8">

              Build Your{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Dream Gaming PC
              </span>

            </h1>

            <p className="text-gray-400 text-lg leading-8 max-w-xl mb-10">
              Design, customize, and build the ultimate gaming rig with our intelligent PC builder.
              Real-time compatibility checking, dynamic pricing, and premium components.
            </p>

            <div className="relative z-20 flex flex-wrap gap-5">

  <Link to="/builder" className="relative z-20">

    <motion.button
      whileHover={{ scale: 1.05 }}
      className="relative z-20 group bg-purple-600 hover:bg-purple-700 transition px-8 py-4 rounded-xl flex items-center gap-2 font-medium"
    >

      <Sparkles className="w-5 h-5" />

      Build Now

      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />

    </motion.button>

  </Link>

  <Link to="/shop" className="relative z-20">

    <motion.button
      whileHover={{ scale: 1.05 }}
      className="relative z-20 border border-purple-500/20 hover:bg-purple-500/10 transition px-8 py-4 rounded-xl"
    >

      Explore Components

    </motion.button>

  </Link>

</div>
            

            {/* STATS */}

            <div className="flex gap-10 mt-14">

              {[
                { value: "10K+", label: "Builds Completed" },
                { value: "500+", label: "Components" },
                { value: "4.9", label: "Rating" },
              ].map((item, index) => (

                <motion.div
                  key={index}
                  whileHover={{ scale: 1.08 }}
                >

                  <h2 className="text-3xl font-bold">
                    {item.value}
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.label}
                  </p>

                </motion.div>

              ))}

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >

            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-[100px] rounded-full" />

            <motion.img
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              src={heroPc}
              alt=""
              className="relative z-10 w-full max-w-xl mx-auto"
            />

          </motion.div>

        </div>

      </section>

      {/* FEATURED BUILDS */}

      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold mb-4">

              Featured{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Builds
              </span>

            </h2>

            <p className="text-gray-400">
              Hand-crafted gaming rigs optimized for every budget.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {featuredBuilds.map((build, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden"
              >

                <div className="relative overflow-hidden">

                  <img
                    src={build.image}
                    alt=""
                    className="h-60 w-full object-cover hover:scale-110 transition duration-700"
                  />

                  <div className="absolute top-4 right-4 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full text-cyan-400 text-xs">
                    {build.price}
                  </div>

                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold mb-3">
                    {build.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 mb-5">
                    High-end gaming system with premium cooling and RTX graphics.
                  </p>

                  <div className="flex gap-5 text-sm text-gray-400 mb-5">

                    <span>{build.fps}</span>

                    <span>{build.usage}</span>

                  </div>

                  <Link to="/builder">

                    <button className="w-full bg-purple-600/20 hover:bg-purple-600 transition py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2">

                      Customize Build

                      <ArrowRight className="w-4 h-4" />

                    </button>

                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* WHY CHOOSE */}

      <section className="py-28 bg-[#070B18]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold mb-4">

              Why Choose{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                CyberRig
              </span>

            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {features.map((feature, index) => (

              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0B1020] border border-purple-500/20 rounded-2xl p-8"
              >

                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6">

                  <feature.icon className="w-7 h-7 text-cyan-400" />

                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {feature.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* POPULAR COMPONENTS */}

      <section className="py-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold mb-4">

              Popular{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Components
              </span>

            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product, index) => (

              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-[#0B1020] border border-purple-500/20 rounded-2xl overflow-hidden"
              >

                <div className="overflow-hidden">

                  <img
                    src={product.image}
                    alt=""
                    className="h-52 w-full object-cover hover:scale-110 transition duration-700"
                  />

                </div>

                <div className="p-5">

                  <span className="text-cyan-400 text-xs uppercase">
                    {product.category}
                  </span>

                  <h3 className="font-bold text-lg mt-2 mb-4">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-1 mb-4">

                    {[1,2,3,4,5].map((star)=>(
                      <Star
                        key={star}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}

                  </div>

                  <div className="flex items-center justify-between mb-5">

                    <h2 className="text-2xl font-bold">
                      {product.price}
                    </h2>

                    <button className="w-10 h-10 rounded-xl border border-purple-500/20 flex items-center justify-center hover:bg-purple-500/10 transition">

                      <Heart className="w-4 h-4" />

                    </button>

                  </div>

                  <Link to="/shop">

                    <button className="w-full bg-purple-600 hover:bg-purple-700 transition py-3 rounded-xl text-sm font-medium">
                      View Details
                    </button>

                  </Link>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}

      <section className="py-28 bg-[#070B18]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold mb-4">

              What Our{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Customers Say
              </span>

            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {reviews.map((review, index) => (

              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-[#0B1020] border border-purple-500/20 rounded-2xl p-6"
              >

                <div className="flex gap-1 mb-5">

                  {[1,2,3,4,5].map((star)=>(
                    <Star
                      key={star}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}

                </div>

                <p className="text-gray-400 leading-7 text-sm mb-8">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4 pt-5 border-t border-purple-500/10">

                  <img
                    src={review.avatar}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>

                    <div className="flex items-center gap-2">

                      <h3 className="font-semibold">
                        {review.name}
                      </h3>

                      <ShieldCheck className="w-4 h-4 text-cyan-400" />

                    </div>

                    <p className="text-gray-500 text-sm">
                      Verified Buyer
                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-32">

        <div className="max-w-5xl mx-auto px-6">

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-[#0B1020] border border-purple-500/20 rounded-3xl p-16 text-center relative overflow-hidden"
          >

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-purple-500/10 blur-[120px]" />

            <div className="relative z-10">

              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-8">

                <Sparkles className="w-10 h-10 text-white" />

              </div>

              <h2 className="text-5xl font-bold leading-tight mb-6">

                Ready To Build Your{" "}

                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Ultimate Rig?
                </span>

              </h2>

              <p className="text-gray-400 text-lg leading-8 max-w-2xl mx-auto mb-10">
                Start customizing your dream gaming PC now with premium components and futuristic designs.
              </p>

              <div className="flex flex-wrap justify-center gap-5">

                <Link to="/builder">

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-purple-600 hover:bg-purple-700 transition px-10 py-4 rounded-xl font-medium"
                  >
                    Start Building
                  </motion.button>

                </Link>

                <Link to="/shop">

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="border border-purple-500/30 hover:bg-purple-500/10 transition px-10 py-4 rounded-xl"
                  >
                    Browse Components
                  </motion.button>

                </Link>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
}

export default Home;