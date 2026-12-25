import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


import pricingHero from "../assets/pricing-hero.jpg";

const pricingPlans = [
  {
    id: "monthly",
    name: "Monthly",
    price: "49",
    period: "month",
    popular: false,

    included: [
      "Full gym access",
      "5 classes per month",
      "Locker room access",
      "Fitness assessment",
      "Standard equipment",
      "Open gym hours",
    ],

    excluded: [
      "Personal training sessions",
      "Nutrition planning",
      "Priority booking",
      "Guest passes",
    ],
  },

  {
    id: "quarterly",
    name: "Quarterly",
    price: "129",
    period: "3 months",
    popular: true,

    included: [
      "Full gym access",
      "Unlimited classes",
      "Locker room + sauna",
      "Fitness assessment",
      "All equipment access",
      "2 PT sessions/month",
      "Nutrition consultation",
      "Priority class booking",
      "2 guest passes/month",
    ],

    excluded: [],
  },

  {
    id: "annual",
    name: "Annual Elite",
    price: "449",
    period: "year",
    popular: false,

    included: [
      "Everything in Quarterly",
      "Unlimited PT sessions",
      "Custom meal planning",
      "Quarterly body scans",
      "Exclusive merch drops",
      "VIP locker",
      "Bring a friend anytime",
      "Recovery lounge access",
      "Competition prep support",
    ],

    excluded: [],
  },
];

const comparisonFeatures = [
  {
    feature: "Full gym access",
    monthly: true,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Unlimited classes",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Locker room + sauna",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Fitness assessment",
    monthly: true,
    quarterly: true,
    annual: true,
  },

  {
    feature: "All equipment access",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Personal training sessions",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Nutrition consultation",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Priority class booking",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Guest passes",
    monthly: false,
    quarterly: true,
    annual: true,
  },

  {
    feature: "Custom meal planning",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "Quarterly body scans",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "Exclusive merch drops",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "VIP locker",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "Bring a friend anytime",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "Recovery lounge access",
    monthly: false,
    quarterly: false,
    annual: true,
  },

  {
    feature: "Competition prep support",
    monthly: false,
    quarterly: false,
    annual: true,
  },
];

const Pricing = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">


  

      <main>

        {/* ================= HERO ================= */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

          {/* HERO IMAGE */}
          <img
            src={pricingHero}
            alt="Pricing Hero"
            className="
            absolute inset-0
            w-full h-full
            object-cover object-center
            scale-105
            "
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/75" />

          {/* GREEN RADIAL */}
          <div
            className="
            absolute inset-0
            bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.15),transparent_65%)]
            "
          />

          {/* HERO CONTENT */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">

            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >

              {/* BADGE */}
              <div
                className="
                inline-flex
                items-center
                px-5 py-2
                rounded-full
                border border-[#39FF14]/20
                bg-[#39FF14]/10
                text-[#39FF14]
                text-sm
                font-semibold
                mb-6
                backdrop-blur-xl
                "
              >
                No Hidden Fees. Just Results.
              </div>

              {/* TITLE */}
              <h1
                className="
                text-5xl md:text-7xl lg:text-8xl
                font-black
                uppercase
                tracking-tight
                leading-none
                mb-6
                "
              >
                Choose Your{" "}

                <span
                  className="
                  text-[#39FF14]
                  drop-shadow-[0_0_35px_rgba(57,255,20,0.8)]
                  "
                >
                  Forge
                </span>

              </h1>

              {/* DESC */}
              <p
                className="
                text-gray-300
                text-lg md:text-xl
                max-w-2xl
                mx-auto
                leading-relaxed
                "
              >
                Simple, transparent pricing designed
                for every level of commitment.
                Your transformation is the only investment
                that matters.
              </p>

            </motion.div>

          </div>

        </section>

        {/* ================= PRICING CARDS ================= */}
        <section className="relative py-28">

          {/* BG GLOW */}
          <div
            className="
            absolute top-0 left-1/2
            -translate-x-1/2
            w-[900px] h-[500px]
            bg-[#39FF14]/5
            blur-[160px]
            rounded-full
            "
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.5,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className={`
                  relative
                  rounded-[32px]
                  overflow-hidden
                  p-8
                  backdrop-blur-xl
                  transition-all duration-300
                  ${
                    plan.popular
                      ? "bg-[#111111] border border-[#39FF14]/40 shadow-[0_0_45px_rgba(57,255,20,0.2)] scale-[1.03]"
                      : "bg-[#111111] border border-white/10"
                  }
                  `}
                >

                  {/* POPULAR BADGE */}
                  {plan.popular && (
                    <div
                      className="
                      absolute
                      top-5 left-1/2
                      -translate-x-1/2
                      px-5 py-2
                      rounded-full
                      bg-[#39FF14]
                      text-black
                      text-xs
                      font-black
                      uppercase
                      tracking-widest
                      shadow-[0_0_20px_rgba(57,255,20,0.5)]
                      "
                    >
                      Most Popular
                    </div>
                  )}

                  {/* PLAN NAME */}
                  <p
                    className="
                    text-gray-400
                    uppercase
                    text-sm
                    tracking-[4px]
                    mb-4
                    "
                  >
                    {plan.name}
                  </p>

                  {/* PRICE */}
                  <div className="mb-8">

                    <span
                      className="
                      text-6xl
                      md:text-7xl
                      font-black
                      "
                    >
                      ${plan.price}
                    </span>

                    <span className="text-gray-400 text-lg">
                      /{plan.period}
                    </span>

                  </div>

                  {/* SAVE */}
                  {plan.id === "annual" && (
                    <p className="text-[#39FF14] text-sm mb-6">
                      Save $139 vs monthly
                    </p>
                  )}

                  {/* INCLUDED */}
                  <ul className="space-y-4 mb-5">

                    {plan.included.map((feature) => (
                      <li
                        key={feature}
                        className="
                        flex items-start gap-3
                        text-gray-300
                        text-sm
                        "
                      >

                        {/* CHECK */}
                        <div
                          className="
                          min-w-[24px]
                          h-[24px]
                          rounded-full
                          bg-[#39FF14]/10
                          border border-[#39FF14]/20
                          flex items-center justify-center
                          shadow-[0_0_18px_rgba(57,255,20,0.2)]
                          mt-[1px]
                          "
                        >
                          <i className="
                          ri-check-line
                          text-[#39FF14]
                          text-sm
                          "></i>
                        </div>

                        <span>{feature}</span>

                      </li>
                    ))}

                  </ul>

                  {/* EXCLUDED */}
                  {plan.excluded.length > 0 && (
                    <ul className="space-y-4 mb-8 opacity-45">

                      {plan.excluded.map((feature) => (
                        <li
                          key={feature}
                          className="
                          flex items-start gap-3
                          text-sm text-gray-500
                          "
                        >

                          {/* CROSS */}
                          <div
                            className="
                            min-w-[24px]
                            h-[24px]
                            rounded-full
                            bg-white/5
                            border border-white/10
                            flex items-center justify-center
                            mt-[1px]
                            "
                          >
                            <i className="
                            ri-close-line
                            text-gray-500
                            text-sm
                            "></i>
                          </div>

                          <span>{feature}</span>

                        </li>
                      ))}

                    </ul>
                  )}

                  {/* BUTTON */}
                  <Link
                    to="/contact"
                    className={`
                    w-full
                    py-4
                    rounded-2xl
                    flex items-center justify-center
                    uppercase
                    font-black
                    tracking-[3px]
                    transition-all duration-300
                    ${
                      plan.popular
                        ? "bg-[#39FF14] text-black hover:scale-[1.03] shadow-[0_0_30px_rgba(57,255,20,0.35)]"
                        : "border border-[#39FF14]/30 text-[#39FF14] hover:bg-[#39FF14]/10"
                    }
                    `}
                  >

                    {plan.popular
                      ? "Start Free Trial"
                      : "Get Started"}

                  </Link>

                </motion.div>
              ))}

            </div>

          </div>

        </section>

        {/* ================= COMPARISON TABLE ================= */}
        <section className="pb-28">

          <div className="max-w-6xl mx-auto px-4 md:px-6">

            {/* TITLE */}
            <div className="text-center mb-14">

              <h2
                className="
                text-4xl md:text-5xl
                font-black
                uppercase
                mb-4
                "
              >
                Full{" "}

                <span className="text-[#39FF14]">
                  Comparison
                </span>

              </h2>

              <div
                className="
                w-24 h-[3px]
                bg-[#39FF14]
                rounded-full
                mx-auto
                "
              />

            </div>

            {/* TABLE */}
            <div
              className="
              overflow-x-auto
              rounded-[32px]
              border border-white/10
              bg-[#111111]
              "
            >

              <table className="w-full min-w-[800px]">

                <thead>

                  <tr className="border-b border-white/10">

                    <th className="p-6 text-left text-gray-400 uppercase text-sm">
                      Feature
                    </th>

                    <th className="p-6 uppercase">
                      Monthly
                    </th>

                    <th className="p-6 uppercase text-[#39FF14]">
                      Quarterly
                    </th>

                    <th className="p-6 uppercase">
                      Annual
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {comparisonFeatures.map((item, index) => (
                    <tr
                      key={item.feature}
                      className={`
                      border-b border-white/5
                      ${
                        index % 2 === 0
                          ? "bg-white/[0.02]"
                          : ""
                      }
                      `}
                    >

                      <td className="p-5 text-gray-300 text-sm">
                        {item.feature}
                      </td>

                      {/* MONTHLY */}
                      <td className="text-center">

                        {item.monthly ? (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-[#39FF14]/10
                              border border-[#39FF14]/20
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-check-line
                              text-[#39FF14]
                              text-sm
                              "></i>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-white/5
                              border border-white/10
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-close-line
                              text-gray-600
                              text-sm
                              "></i>
                            </div>
                          </div>
                        )}

                      </td>

                      {/* QUARTERLY */}
                      <td className="text-center">

                        {item.quarterly ? (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-[#39FF14]/10
                              border border-[#39FF14]/20
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-check-line
                              text-[#39FF14]
                              text-sm
                              "></i>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-white/5
                              border border-white/10
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-close-line
                              text-gray-600
                              text-sm
                              "></i>
                            </div>
                          </div>
                        )}

                      </td>

                      {/* ANNUAL */}
                      <td className="text-center">

                        {item.annual ? (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-[#39FF14]/10
                              border border-[#39FF14]/20
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-check-line
                              text-[#39FF14]
                              text-sm
                              "></i>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <div
                              className="
                              w-7 h-7
                              rounded-full
                              bg-white/5
                              border border-white/10
                              flex items-center justify-center
                              "
                            >
                              <i className="
                              ri-close-line
                              text-gray-600
                              text-sm
                              "></i>
                            </div>
                          </div>
                        )}

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </section>

        {/* ================= CTA ================= */}
        <section className="relative py-32 overflow-hidden">

          {/* BG GLOW */}
          <div
            className="
            absolute inset-0
            bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.12),transparent_65%)]
            "
          />

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">

            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
            >

              <h2
                className="
                text-5xl md:text-6xl
                font-black
                uppercase
                mb-6
                "
              >
                Ready To{" "}

                <span className="text-[#39FF14]">
                  Forge?
                </span>

              </h2>

              <p
                className="
                text-gray-400
                text-lg
                max-w-2xl
                mx-auto
                mb-10
                "
              >
                Start your 7-day free trial today.
                No credit card required.
                Experience the IronForge difference.
              </p>

              <Link
                to="/contact"
                className="
                inline-flex
                items-center justify-center
                px-10 py-5
                rounded-2xl
                bg-[#39FF14]
                text-black
                font-black
                uppercase
                tracking-widest
                hover:scale-105
                transition-all duration-300
                shadow-[0_0_35px_rgba(57,255,20,0.35)]
                "
              >
                Start Free Trial
              </Link>

            </motion.div>

          </div>

        </section>

      </main>


    </div>
  );
};

export default Pricing;